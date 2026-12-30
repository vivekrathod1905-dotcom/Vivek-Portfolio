"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

type Song = { videoId: string; startSeconds: number; loud: number };
type Player = {
  loadVideoById(s: Song): void; cueVideoById(s: Song): void; playVideo(): void; pauseVideo(): void; mute(): void; unMute(): void;
  seekTo(s: number, ahead: boolean): void; setVolume(v: number): void; getPlayerState(): number; getCurrentTime(): number; destroy(): void;
};
/** One hidden player and the song it holds. */
type Deck = { p: Player; song: Song };
type YT = { Player: new (el: HTMLElement, o: object) => Player };
declare global { interface Window { YT?: YT; onYouTubeIframeAPIReady?: () => void } }
const ENDED = 0, PLAYING = 1, BUFFERING = 3;
const AGAIN = "Tap again to play";

/** `loud` (0 to 100) evens the songs out: they are mastered at different levels. */
const song = (videoId: string, startSeconds: number, loud: number): Song => ({ videoId, startSeconds, loud });
const NETFLIX = song("kxev7Rt4ptA", 132, 65);
/** What plays where, top to bottom. A row takes over once the top of `at` passes `line` (0 is the top of the screen, 1 the bottom). null is silence. */
const ZONES: [at: string, line: number, song: Song | null][] = [
  [".open", 1, song("Dy6iD-aTVHY", 0, 100)],
  ["#vhs", 0.75, song("czgm5uaO3gI", 17, 80)], // its first 17 seconds are almost silent
  [".ident", 0.8, null],
  [".hit", 0.8, NETFLIX], // Motion marks the ident when the N lands: ta-dum, then the song
  ["#netflix", 0.75, NETFLIX], // the black is gone by now, or was never there (reduced motion)
  ["#hartaal", 0.75, song("kI5m5r5WMj0", 166, 80)],
  ["#kathputli", 0.75, song("ohg-Ltvtlvg", 0, 80)],
  ["#contact", 0.75, song("eiA6-CxLO9U", 0, 100)],
];

function here(): Song | null {
  let now = ZONES[0][2];
  for (const [at, line, s] of ZONES) {
    const box = document.querySelector(at)?.getClientRects()[0];
    if (box && box.top <= innerHeight * line + 1) now = s;
  }
  return now;
}
const place = (s: Song | null) => ZONES.findIndex((z) => z[2] === s);

/** Two deep hits and a ringing chord, made on the spot: in the spirit of the Netflix sound, not a copy of its recording. */
function tadum(ac: AudioContext) {
  const out = ac.createDynamicsCompressor(), level = ac.createGain();
  level.gain.value = 0.5; // sits with the songs
  out.connect(level).connect(ac.destination);
  const note = (type: OscillatorType, from: number, to: number, at: number, loud: number, length: number) => {
    const t = ac.currentTime + 0.02 + at, o = ac.createOscillator(), low = ac.createBiquadFilter(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + 0.07);
    low.frequency.setValueAtTime(1800, t);
    low.frequency.exponentialRampToValueAtTime(180, t + length);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(loud, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    o.connect(low).connect(g).connect(out);
    o.start(t);
    o.stop(t + length);
  };
  note("sine", 190, 73, 0, 0.9, 0.35);
  note("triangle", 300, 147, 0, 0.4, 0.2);
  note("sine", 170, 55, 0.24, 1, 1.5);
  note("triangle", 260, 110, 0.24, 0.5, 0.5);
  for (const f of [73.4, 110, 146.8, 220.5]) note("sawtooth", f, f, 0.24, 0.13, 2.4);
}

function api(): Promise<YT> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return new Promise((ok, fail) => {
    window.onYouTubeIframeAPIReady = () => ok(window.YT!);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => { s.remove(); fail(); };
    document.head.append(s);
  });
}

/** The song after this one, going down the page. */
const following = (s: Song) => ZONES.slice(place(s) + 1).find((z) => z[2] && z[2] !== s)?.[2];

/** Safari only lets a player make sound if it was already there when the button was tapped. */
const safari = () => /AppleWebKit(?!.*Chrom)/.test(navigator.userAgent);

/** Hidden players that follow the scroll. One plays; the other holds the next song, paused at its first second, so a new section doesn't wait for loading.
    In Safari the tapped player does it all. */
function player(box: HTMLElement, hint: (text: string) => void) {
  const off = new AbortController(), on = { signal: off.signal, passive: true };
  const vol = { v: 0 }, decks: Deck[] = [];
  let ac: AudioContext | undefined, live: Deck | undefined, now: Song | null = null, heard: Song | null = null;
  let playing = false, asked = false, second = false, away = false, wait = 0, watch = 0, still = 0, last = -1;
  const seen = () => { const s = live?.p.getPlayerState(); return s === PLAYING || s === BUFFERING; };

  const fade = (v: number, duration: number, then?: () => void) =>
    gsap.to(vol, { v, duration, ease: "none", overwrite: true, onUpdate: () => live?.p.setVolume(vol.v), onComplete: then });
  /** Moves the music on to `now`. While it's off, just keeps the right song ready. */
  const change = () => {
    if (!live || now === heard) return;
    if (!playing) { heard = now; if (now) live.p.cueVideoById((live.song = now)); return; }
    fade(0, 0.25, () => {
      if (!live || now === heard) { fade(now?.loud ?? 0, 0.35); return; }
      const next = now && (decks.find((d) => d.song === now) ?? decks.find((d) => d !== live) ?? live);
      heard = now;
      if (next !== live) { live.p.pauseVideo(); live.p.seekTo(live.song.startSeconds, true); }
      if (!now || !next) return;
      live = next;
      live.p.setVolume(0);
      live.p.unMute();
      if (live.song === now) live.p.playVideo();
      else live.p.loadVideoById((live.song = now));
      fade(now.loud, 1);
    });
  };
  const follow = () => {
    const next = here();
    if (next === now) return;
    const drop = playing && next === NETFLIX && place(now) < place(next) && !document.hidden;
    if (drop) tadum(ac!);
    now = next;
    clearTimeout(wait);
    wait = window.setTimeout(change, drop ? 1000 : 120); // the ta-dum rings first; a fast scroll past a section doesn't start its song
  };
  /** Starts the song that is lined up. In Safari this has to happen inside the tap. */
  const go = () => { if (live && heard) { live.p.playVideo(); fade(heard.loud, 0.4); } };

  const add = (yt: YT, song: Song, first: boolean) => {
    const el = document.createElement("div");
    box.append(el);
    const p = new yt.Player(el, {
      host: "https://www.youtube-nocookie.com", width: 200, height: 200, videoId: song.videoId,
      playerVars: { autoplay: first ? 0 : 1, mute: first ? 0 : 1, start: song.startSeconds, playsinline: 1, rel: 0 },
      events: {
        onReady: () => {
          if (off.signal.aborted) return;
          decks.push(d);
          if (!first) return;
          live = d;
          heard = heard && song;
          if (playing) go();
          change();
          /* Some phones hold the sound back until one more tap: ask for it when the song stands still */
          watch = window.setInterval(() => {
            const t = live!.p.getCurrentTime();
            still = playing && now && !document.hidden && t === last && !seen() ? still + 1 : 0;
            last = t;
            hint(still > 2 ? AGAIN : "");
          }, 1000);
        },
        onStateChange: ({ data }: { data: number }) => {
          if (data === ENDED && d === live) { p.seekTo(d.song.startSeconds, true); p.playVideo(); }
          if (data !== PLAYING || !live) return;
          /* Loaded in the background: wait at the first second */
          if (d !== live) { p.pauseVideo(); p.seekTo(d.song.startSeconds, true); return; }
          if (!playing) { p.pauseVideo(); return; }
          const next = following(d.song), spare = decks.find((x) => x !== live);
          if (!next || safari()) return;
          if (!second) { second = true; add(yt, next, false); }
          else if (spare && spare.song !== next) { spare.p.mute(); spare.p.loadVideoById((spare.song = next)); }
        },
      },
    });
    const d: Deck = { p, song };
    off.signal.addEventListener("abort", () => p.destroy());
  };

  /** Loads the first player. */
  const boot = () => {
    if (asked) return;
    asked = true;
    now = heard = here();
    addEventListener("scroll", follow, on);
    addEventListener("resize", follow, on);
    addEventListener("hit", follow, on);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { away = seen(); if (away) live?.p.pauseVideo(); }
      else if (away) { away = false; if (now) live?.p.playVideo(); }
    }, on);
    api().then((yt) => { if (!off.signal.aborted) add(yt, now ?? NETFLIX, true); }, () => { asked = false; if (playing) hint("Couldn’t load"); });
  };

  return {
    boot,
    play: () => {
      playing = true;
      still = 0;
      ac ??= new AudioContext();
      void ac.resume();
      boot();
      go();
    },
    pause: () => { playing = false; fade(0, 0.2, () => live?.p.pauseVideo()); },
    end: () => {
      off.abort();
      clearTimeout(wait);
      clearInterval(watch);
      gsap.killTweensOf(vol);
      void ac?.close();
      box.replaceChildren();
    },
  };
}

/** The music button. Browsers block sound until a tap, so nothing plays before that, and except in Safari nothing loads either. */
export default function Music() {
  const [on, setOn] = useState(false), [note, setNote] = useState("");
  const box = useRef<HTMLDivElement>(null), music = useRef<ReturnType<typeof player>>(undefined);
  useEffect(() => {
    const m = (music.current = player(box.current!, setNote));
    const early = safari() ? setTimeout(m.boot, 1500) : 0;
    return () => { clearTimeout(early); m.end(); };
  }, []);
  const toggle = () => {
    const again = on && note === AGAIN;
    if (on && !again) music.current!.pause(); else music.current!.play();
    setNote("");
    setOn(!on || again);
  };
  return (
    <div className={`music ${on ? "on" : ""}`}>
      <div className="tv" ref={box} inert />
      <button type="button" onClick={toggle} aria-label={on ? "Stop music" : undefined}><i aria-hidden="true"><b /><b /><b /></i>{!on && "Play music"}</button>
      <p role="status">{note}</p>
    </div>
  );
}
