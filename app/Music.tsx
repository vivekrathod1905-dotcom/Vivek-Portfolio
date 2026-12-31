"use client";

import { useEffect, useRef, useState } from "react";

/** What plays where, top to bottom. A row takes over once the top of `at` passes `line` (0 is the top of the screen, 1 the bottom). null is silence.
    The songs are files in public/music, already cut to the second they start from and evened out in volume. */
const ZONES: [at: string, line: number, song: string | null][] = [
  [".open", 1, "now-or-never"],
  ["#vhs", 0.75, "lutt-le-gaya"],
  [".ident", 0.8, null], // the N comes in silence and lands on the ta-dum
  [".ident.out", 0.8, "after-hours"], // Motion marks the ident near its end, so the beat drops as the section appears
  ["#netflix", 0.8, "after-hours"], // the black is gone by now, or was never there (reduced motion)
  ["#hartaal", 0.75, "dehshat-ho"],
  ["#kathputli", 0.75, "die-trying"],
  ["#contact", 0.75, "nokia"],
];
const SONGS = [...new Set(ZONES.flatMap((z) => z[2] ?? []))];
const file = (name: string) => `music/${name}.mp3`;

function here(): string | null {
  let now = ZONES[0][2];
  for (const [at, line, song] of ZONES) {
    const box = document.querySelector(at)?.getClientRects()[0];
    if (box && box.top <= innerHeight * line + 1) now = song;
  }
  return now;
}

type Track = { el: HTMLAudioElement; vol: AudioParam; rest?: number };

/** One player per song, all through one mixer: that fades without clicks, also on iPhones, which ignore a player's own volume. */
function jukebox(fail: () => void) {
  const off = new AbortController(), on = { signal: off.signal, passive: true };
  const tracks = new Map<string | null, Track>();
  let ac: AudioContext | undefined, master: GainNode, tadum: AudioBuffer | undefined;
  let playing = false, next: string | null = null, now: string | null = null, wait = 0;

  const loud = (up: boolean) => master.gain.setTargetAtTime(+up, ac!.currentTime, 0.08);
  /** Brings a song up, or lets it sink under the next one. After sinking it goes back to its start. */
  const fade = (song: string | null, up: boolean) => {
    const t = tracks.get(song);
    if (!t) return;
    clearTimeout(t.rest);
    t.vol.setTargetAtTime(+up, ac!.currentTime, up ? 0.15 : 0.4);
    if (!up) { t.rest = window.setTimeout(() => { t.el.pause(); t.el.currentTime = 0; }, 2400); return; }
    if (t.el.error) t.el.load();
    t.el.play().catch((e) => { if (e.name !== "AbortError") fail(); });
    const after = tracks.get(SONGS[SONGS.indexOf(song!) + 1]);
    if (after) after.el.preload = "auto";
  };
  const change = () => {
    if (!playing || next === now) return;
    fade(now, false);
    fade(next, true);
    now = next;
  };
  const follow = (e: Event) => {
    const song = here();
    if (song === next) return;
    next = song;
    clearTimeout(wait);
    wait = window.setTimeout(change, e.type === "scroll" ? 250 : 0); // a fast scroll past a section doesn't start its song
  };

  /** Sets everything up. Has to run inside a tap: Safari then lets every player that is loaded here make sound later on. */
  const open = () => {
    const a = new AudioContext();
    master = a.createGain();
    master.gain.value = 0;
    master.connect(a.destination);
    for (const song of SONGS) {
      const el = new Audio(), g = a.createGain();
      el.preload = "none"; // nothing is fetched before its turn
      el.loop = true;
      el.src = file(song);
      el.load();
      g.gain.value = 0;
      a.createMediaElementSource(el).connect(g).connect(master);
      tracks.set(song, { el, vol: g.gain });
    }
    fetch(file("netflix")).then((r) => r.arrayBuffer()).then((b) => a.decodeAudioData(b)).then((b) => { tadum = b; }, () => {});
    for (const e of ["scroll", "resize", "out"]) addEventListener(e, follow, on);
    addEventListener("hit", () => {
      if (!playing || !tadum || here() || document.hidden) return; // the film also runs on for someone who has scrolled past it
      const s = a.createBufferSource();
      s.buffer = tadum;
      s.connect(master);
      s.start();
    }, on);
    document.addEventListener("visibilitychange", () => {
      const el = playing && tracks.get(now)?.el;
      loud(playing && !document.hidden);
      if (!el) return;
      if (document.hidden) el.pause(); else { void a.resume(); void el.play(); }
    }, on);
    return a;
  };

  return {
    play: () => {
      ac ??= open();
      void ac.resume();
      playing = true;
      loud(true);
      next = here();
      change();
    },
    stop: () => {
      playing = false;
      loud(false);
      fade(now, false);
      now = null;
    },
    end: () => {
      off.abort();
      clearTimeout(wait);
      tracks.forEach((t) => { clearTimeout(t.rest); t.el.pause(); t.el.removeAttribute("src"); });
      void ac?.close();
    },
  };
}

/** The music button. Browsers block sound until a tap, so nothing plays or loads before that. */
export default function Music() {
  const [on, setOn] = useState(false), [note, setNote] = useState("");
  const music = useRef<ReturnType<typeof jukebox>>(undefined);
  useEffect(() => {
    const m = (music.current = jukebox(() => { m.stop(); setOn(false); setNote("Couldn’t load"); }));
    return m.end;
  }, []);
  const toggle = () => {
    if (on) music.current!.stop(); else music.current!.play();
    setNote("");
    setOn(!on);
  };
  return (
    <div className={`music ${on ? "on" : ""}`}>
      <button type="button" onClick={toggle} aria-label={on ? "Stop music" : undefined}><i aria-hidden="true"><b /><b /><b /></i>{!on && "Play music"}</button>
      <p role="status">{note}</p>
    </div>
  );
}
