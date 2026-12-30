"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

type Song = { videoId: string; startSeconds: number; loud: number };
type Player = {
  loadVideoById(s: Song): void; playVideo(): void; pauseVideo(): void;
  seekTo(s: number, ahead: boolean): void; setVolume(v: number): void; getPlayerState(): number; getCurrentTime(): number; destroy(): void;
};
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
  [".ident", 0, NETFLIX], // the N dives here: ta-dum, then the song
  ["#netflix", 0.75, NETFLIX], // reduced motion has no .ident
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

/** Starts the hidden player and follows the scroll. */
function start(box: HTMLElement, hint: (text: string) => void) {
  const off = new AbortController(), on = { signal: off.signal, passive: true };
  const ac = new AudioContext(), vol = { v: 0 };
  let p: Player | undefined, now = here(), heard = now, away = false, wait = 0, watch = 0, still = 0, last = -1;
  const seen = () => { const s = p?.getPlayerState(); return s === PLAYING || s === BUFFERING; };
  void ac.resume();

  const fade = (v: number, duration: number, then?: () => void) =>
    gsap.to(vol, { v, duration, ease: "none", overwrite: true, onUpdate: () => p?.setVolume(vol.v), onComplete: then });
  /** Moves the player on to `now`. */
  const change = () => {
    if (!p || now === heard) return;
    fade(0, 0.25, () => {
      if (!p || now === heard) { fade(now?.loud ?? 0, 0.35); return; }
      heard = now;
      if (!now) p.pauseVideo();
      else { p.loadVideoById(now); fade(now.loud, 1.2); }
    });
  };
  const follow = () => {
    const next = here();
    if (next === now) return;
    if (next === NETFLIX && place(now) < place(next) && !document.hidden) tadum(ac);
    now = next;
    clearTimeout(wait);
    wait = window.setTimeout(change, 120); // a fast scroll past a section doesn't load its song
  };
  addEventListener("scroll", follow, on);
  addEventListener("resize", follow, on);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { away = seen(); if (away) p?.pauseVideo(); }
    else if (away) { away = false; if (now) p?.playVideo(); }
  }, on);

  api().then((yt) => {
    if (off.signal.aborted) return;
    const el = document.createElement("div"), first = now ?? NETFLIX;
    box.append(el);
    const made = new yt.Player(el, {
      host: "https://www.youtube-nocookie.com", width: 200, height: 200, videoId: first.videoId,
      playerVars: { autoplay: now ? 1 : 0, start: first.startSeconds, playsinline: 1, rel: 0 },
      events: {
        onReady: () => {
          if (off.signal.aborted) return;
          p = made;
          heard = heard && first;
          fade(first.loud, 0);
          change();
          /* Some phones hold the sound back until one more tap: ask for it when the song stands still */
          watch = window.setInterval(() => {
            const t = made.getCurrentTime();
            still = now && !document.hidden && t === last && !seen() ? still + 1 : 0;
            last = t;
            hint(still > 3 ? AGAIN : "");
          }, 1000);
        },
        onStateChange: ({ data }: { data: number }) => {
          if (data === ENDED && heard) { made.seekTo(heard.startSeconds, true); made.playVideo(); }
        },
      },
    });
    off.signal.addEventListener("abort", () => made.destroy());
  }, () => hint("Couldn’t load"));

  return {
    play: () => { still = 0; p?.playVideo(); },
    stop: () => {
      off.abort();
      clearTimeout(wait);
      clearInterval(watch);
      gsap.killTweensOf(vol);
      void ac.close();
      box.replaceChildren();
    },
  };
}

/** The music button. Browsers block sound until a tap, so nothing plays (or loads) before that. */
export default function Music() {
  const [on, setOn] = useState(false), [note, setNote] = useState("");
  const box = useRef<HTMLDivElement>(null), music = useRef<ReturnType<typeof start>>(undefined);
  useEffect(() => () => music.current?.stop(), []);
  const toggle = () => {
    if (on && note === AGAIN) { setNote(""); music.current?.play(); return; }
    music.current?.stop();
    music.current = on ? undefined : start(box.current!, setNote);
    setNote("");
    setOn(!on);
  };
  return (
    <div className={`music ${on ? "on" : ""}`}>
      <div className="tv" ref={box} inert />
      <button type="button" onClick={toggle} aria-label={on ? "Stop music" : undefined}><i aria-hidden="true"><b /><b /><b /></i>{!on && "Play music"}</button>
      <p role="status">{note}</p>
    </div>
  );
}
