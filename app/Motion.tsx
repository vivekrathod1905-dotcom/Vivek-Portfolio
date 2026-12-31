"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect } from "react";

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = (s: string, r: ParentNode = document) => [...r.querySelectorAll<HTMLElement>(s)];
const seg = (p: number, a: number, b: number) => gsap.utils.clamp(0, 1, (p - a) / (b - a));

/* ---------- The design's own behaviour ---------- */

/** The Direction tiles are frosted: each holds a blurred copy of the headline, lined up with the letters behind it. */
function frost() {
  const box = $(".big"), letters = $(".rise", box);
  for (const li of $$(".tiles li")) {
    const ul = li.parentElement!;
    let b = $(".blur", li);
    if (li.offsetTop + ul.offsetTop > box.offsetTop + box.offsetHeight + 20) { b?.remove(); continue; }
    if (!b) {
      b = document.createElement("span");
      b.className = "blur";
      b.setAttribute("aria-hidden", "true");
      b.innerHTML = letters.innerHTML;
      li.prepend(b);
    }
    b.style.width = `${$("main").clientWidth}px`;
    b.style.left = `${-(li.offsetLeft + ul.offsetLeft + 1)}px`;
    b.style.top = `${box.offsetTop - li.offsetTop - ul.offsetTop - 1}px`;
  }
}

/** Headlines rise once; idle motion runs only on screen. */
function observe() {
  const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("live", e.isIntersecting)), { rootMargin: "80px" });
  $$("main section,.open").forEach((s) => live.observe(s));
  const once = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { once.unobserve(e.target); e.target.closest("section")!.classList.add("on"); }
  }), { rootMargin: "0px 0px -12% 0px" });
  $$("section .rise").forEach((r) => once.observe(r.parentElement!));
  return () => { live.disconnect(); once.disconnect(); };
}

function tabs(on: AddEventListenerOptions, calm: boolean) {
  $$("[role=tablist]").forEach((group) => {
    const T = $$("[role=tab]", group), panes = T.map((t) => $(`#${t.getAttribute("aria-controls")}`));
    const show = (k: number, focus = false) => {
      T.forEach((t, i) => {
        t.setAttribute("aria-selected", String(i === k));
        t.tabIndex = i === k ? 0 : -1;
        panes[i].classList.toggle("on", i === k);
      });
      if (focus) T[k].focus();
      ScrollTrigger.refresh();
      if (calm) return;
      const cards = !!$(".ec", panes[k]);
      gsap.fromTo($$("li", panes[k]), cards ? { y: 40, rotation: (i) => 5 - i * 5, scale: 0.92 } : { y: 22, scale: 0.96, opacity: 0 }, { y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.6, stagger: cards ? 0.07 : 0.04, ease: "back.out(1.6)", overwrite: true });
    };
    T.forEach((t, i) => {
      t.addEventListener("click", () => show(i), on);
      t.addEventListener("keydown", (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); show((i + d + T.length) % T.length, true); }
      }, on);
    });
  });
}

function showAll(on: AddEventListenerOptions) {
  $$(".more").forEach((b) => b.addEventListener("click", () => {
    const list = b.parentElement!, all = list.classList.toggle("all");
    b.setAttribute("aria-expanded", String(all));
    b.textContent = all ? "Show fewer" : `Show all ${b.dataset.n}`;
    if (!all) list.scrollIntoView({ block: "nearest" });
    ScrollTrigger.refresh();
  }, on));
}

/* ---------- Added motion ---------- */

/** Rolls the number inside an element up from zero, keeping its prefix and suffix. */
function roll(el: HTMLElement, duration: number) {
  const m = el.textContent!.match(/^(\D*)([\d,.]+)(.*)$/);
  if (!m) return;
  const end = +m[2].replace(/,/g, ""), digits = m[2].split(".")[1]?.length ?? 0, n = { v: 0 };
  const fmt = { minimumFractionDigits: digits, maximumFractionDigits: digits };
  gsap.to(n, { v: end, duration, ease: "power3.out", onUpdate: () => { el.textContent = m[1] + n.v.toLocaleString("en-IN", fmt) + m[3]; } });
}

/** Netflix-style ident. It plays by itself each time the black arrives from above: the N drops out of the title, the camera dives into it,
    and it splits into beams of light. Then the black goes and the section stands in its place. */
function ident(lenis: Lenis, on: AddEventListenerOptions) {
  const box = $(".ident"), stage = $(".stage"), nx = $("#nx"), nn = $("#nn"), bc = $<HTMLCanvasElement>("#beams"), bx = bc.getContext("2d")!;
  const intro = gsap.timeline({ paused: true, defaults: { ease: "none", force3D: false }, onUpdate: () => draw(intro.progress()), onComplete: () => leave() })
    .to("#nx span:not(#nn)", { opacity: 0, duration: 0.13 }, 0.18)
    .to(nn, { x: () => stage.clientWidth / 2 - nn.offsetLeft - nn.offsetWidth / 2, y: () => stage.clientHeight / 2 - nx.offsetTop - nn.offsetTop - nn.offsetHeight / 2, duration: 0.304, ease: "sine.inOut" }, 0.06)
    .to(nn, { scale: 5, duration: 0.304, ease: "sine.in" }, 0.06)
    .call(() => dispatchEvent(new Event("hit")), undefined, 0.364) // Music answers with the ta-dum. The rest is timed to that sound: it blooms, swells and dies away
    .to(nn, { scale: () => (stage.clientHeight * 1.5) / nn.offsetHeight, duration: 0.19, ease: "power2.in" }, 0.364)
    .to(nn, { opacity: 0, duration: 0.08 }, 0.49)
    .call(() => { box.classList.add("out"); dispatchEvent(new Event("out")); }, undefined, 0.92) // Music starts the next song: its beat drops as the section appears
    .add(() => {}, 1) // the beams need the time up to here
    .timeScale(1 / 4); // four seconds

  const COLORS = ["#e50914", "#ff2a33", "#b1060f", "#ff5a1f", "#ffb03a", "#d1206e", "#7a1fa2", "#2b4bff", "#21c8ff", "#fff1e0"];
  const rand = gsap.utils.random;
  const beams = Array.from({ length: 150 }, () => ({ x: rand(-1, 1), z: rand(0.25, 1), w: rand(0.002, 0.014), a: rand(0.35, 1), color: COLORS[Math.floor(rand(0, 1) ** 1.7 * COLORS.length)] }));
  const draw = (t: number) => {
    const W = stage.clientWidth, H = stage.clientHeight;
    if (bc.width !== W || bc.height !== H) { bc.width = W; bc.height = H; }
    bx.clearRect(0, 0, W, H);
    const alpha = seg(t, 0.45, 0.56) * (1 - seg(t, 0.88, 1)), fly = seg(t, 0.45, 1);
    if (!alpha) return;
    bx.globalCompositeOperation = "lighter";
    for (const b of beams) {
      const zoom = 0.16 / Math.max(0.02, b.z * (1 - fly * 0.92)) + fly * 0.5;
      const w = Math.max(1, b.w * zoom * W), x = W / 2 + b.x * zoom * W * 0.55;
      if (x + w < 0 || x - w > W) continue;
      const g = bx.createLinearGradient(x - w, 0, x + w, 0);
      g.addColorStop(0, b.color + "00"); g.addColorStop(0.5, b.color); g.addColorStop(1, b.color + "00");
      bx.globalAlpha = alpha * b.a;
      bx.fillStyle = g;
      bx.fillRect(x - w, 0, w * 2, H);
    }
  };

  /** Puts the black in, ready to play, while its place is below the screen. */
  const arm = () => {
    intro.pause(0).invalidate();
    box.classList.remove("out");
    box.classList.add("ready");
    ScrollTrigger.refresh(true); // waits until the page stands still
  };
  /** Takes the black out once it has played, and the section stands where it was. A page moving by touch can't be put somewhere else:
      then it waits until the page stands still. */
  const leave = () => {
    const { top, height } = box.getBoundingClientRect(), past = -top;
    if (!height || intro.progress() < 1) return;
    const held = past <= height - stage.clientHeight; // the stage fills the screen, or is still coming in
    if (ScrollTrigger.isScrolling() && !(held && lenis.isScrolling === "smooth")) return;
    if (!held && past < height - 1) { lenis.scrollTo(".nf"); return; } // half off the top: glide on to the section first
    const y = scrollY - gsap.utils.clamp(0, height, past);
    box.classList.remove("ready");
    lenis.scrollTo(y, { immediate: true, force: true });
    ScrollTrigger.refresh();
    if (held) gsap.from(".nf>.in", { opacity: 0, scale: 0.94, duration: 0.9, ease: "power2.out", clearProps: "all" }); // the flight ends here
  };
  ScrollTrigger.create({ trigger: box, start: "top bottom", onLeaveBack: arm });
  ScrollTrigger.create({ trigger: box, start: "top 20%", onEnter: () => { if (box.offsetHeight) intro.play(); } });
  ScrollTrigger.addEventListener("scrollEnd", leave);
  on.signal!.addEventListener("abort", () => ScrollTrigger.removeEventListener("scrollEnd", leave));
  if (box.getBoundingClientRect().top > innerHeight) arm();
}

function motion(lenis: Lenis, on: AddEventListenerOptions) {
  /** Plays once when `trigger` arrives. */
  const enter = (trigger: gsap.DOMTarget, start = "top 80%") => ({ trigger, start, once: true });
  /** Follows the scroll. */
  const scrub = (trigger: gsap.DOMTarget, start: string, end: string) => ({ trigger, start, end, scrub: true });

  /* Opening: title, cut-out and lens drift with the pointer at different depths */
  if (matchMedia("(hover:hover)").matches) $(".open").addEventListener("pointermove", (e) => {
    gsap.to(".hero", { "--mx": e.clientX / innerWidth - 0.5, "--my": e.clientY / innerHeight - 0.5, duration: 0.9, ease: "power3.out", overwrite: "auto" });
  }, on);

  /* Direction: the tiles tip up into place as the halves part */
  gsap.from(".tiles li", { y: 130, rotationX: -55, opacity: 0, transformPerspective: 800, transformOrigin: "50% 100%", stagger: 0.12, ease: "power2.out", scrollTrigger: { start: () => innerHeight * 0.68, end: () => innerHeight * 1.2, scrub: true } });

  /* Statements light up word by word */
  for (const p of [".after .say", ".perf .say"]) gsap.from(new SplitText(p, { type: "words" }).words, { opacity: 0.14, stagger: 0.1, ease: "none", scrollTrigger: scrub(p, "top 88%", "bottom 52%") });

  /* Story: a silhouette against the glow, then the light comes up. Taste and business slide together until they overlap */
  gsap.fromTo(".mine img", { y: 60, scale: 0.94, filter: "brightness(0)", transformOrigin: "50% 100%" }, { y: 0, scale: 1, filter: "brightness(1)", ease: "power1.in", scrollTrigger: scrub(".story", "top 85%", "top 25%") });
  gsap.fromTo(".meet", { "--m": 0 }, { "--m": 1, ease: "none", scrollTrigger: scrub(".meet", "top 92%", "bottom 62%") });
  $$(".story h2,.story .txt p").forEach((el) => gsap.from(el, { y: 44, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: enter(el, "top 90%") }));

  /* VHS: the cards are dealt */
  $$(".top3").forEach((ul) => {
    gsap.from($$("li", ul), { y: 150, rotation: (i) => [-14, 6, 16][i], opacity: 0, duration: 0.9, stagger: 0.11, ease: "back.out(1.5)", scrollTrigger: { ...enter(ul, "top 88%"), onEnter: () => $$(".vw strong", ul).forEach((el) => roll(el, 1.4)) } });
  });
  $$(".jobs").forEach((dl) => gsap.from(dl.children, { x: -36, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: enter(dl, "top 85%") }));

  /* People: the film strip is pulled in, then the names arrive like notifications */
  gsap.from(".wash", { xPercent: 100, ease: "power2.out", scrollTrigger: scrub(".wv", "top 95%", "top 55%") });
  $$(".wall h2").forEach((h) => gsap.from(new SplitText(h, { type: "words" }).words, { y: 60, rotation: 6, opacity: 0, duration: 0.8, stagger: 0.07, ease: "back.out(1.8)", scrollTrigger: enter(h, "top 82%") }));
  gsap.from(".even", { scale: 0.86, opacity: 0, duration: 0.7, ease: "back.out(1.7)", scrollTrigger: enter(".even", "top 85%") });
  gsap.from(".pf svg", { rotation: -540, scale: 0, duration: 1.1, delay: 0.35, ease: "back.out(1.6)", scrollTrigger: enter(".even", "top 85%") });
  $$(".ig").forEach((ig) => gsap.from($$("li:not(.x)", ig), { y: 26, scale: 0.94, opacity: 0, duration: 0.5, stagger: 0.07, ease: "back.out(1.5)", scrollTrigger: enter(ig, "top 97%") }));
  $$(".fol").forEach((ul) => gsap.from(ul.children, { scale: 0, opacity: 0, duration: 0.7, stagger: { each: 0.05, from: "random" }, ease: "back.out(2)", scrollTrigger: enter(ul, "top 88%") }));

  /* Netflix: the ident, then the two logos meet */
  ident(lenis, on);
  gsap.timeline({ defaults: { duration: 0.9, ease: "back.out(1.4)" }, scrollTrigger: enter(".marks", "top 78%") })
    .from(".mv", { x: () => -innerWidth * 0.4, rotation: -30, opacity: 0 }, 0)
    .from(".mn", { x: () => innerWidth * 0.4, opacity: 0 }, 0)
    .from(".marks i", { scale: 0, rotation: 270, opacity: 0, duration: 0.6 }, 0.45);
  gsap.from(".nf h2,.nt p,.nf .tabs", { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: enter(".nf h2", "top 85%") });
  gsap.from(".nf .panes", { y: 70, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: enter(".nf .panes", "top 88%") });
  gsap.from(".story1", { scale: 0.88, y: 40, opacity: 0, duration: 0.8, ease: "back.out(1.6)", scrollTrigger: enter(".story1", "top 90%") });

  /* Hartaal: the mic swings up */
  gsap.fromTo(".mic", { "--y": "46cqw", "--r": "34deg" }, { "--y": "0cqw", "--r": "0deg", ease: "power2.out", scrollTrigger: scrub(".har", "top 80%", "top 5%") });

  /* Kathputli: the name lands with a bounce and the puppet is let down on its strings */
  gsap.from(".kath h2", { y: -140, rotation: -4, opacity: 0, duration: 1.5, ease: "elastic.out(1,.55)", scrollTrigger: enter(".kath h2", "top 78%") });
  gsap.fromTo(".puppet", { "--y": "-55cqw" }, { "--y": "0cqw", ease: "power1.out", scrollTrigger: scrub(".hang", "top 95%", "top 25%") });

  /* Actor: the clapperboard slams and the headline takes the hit */
  gsap.timeline({ scrollTrigger: enter(".clap", "top 72%") })
    .fromTo(".clap", { "--r": "-22deg", "--k": 1.35, "--y": "-80px", opacity: 0 }, { "--r": "0deg", "--k": 1, "--y": "0px", opacity: 1, duration: 0.45, ease: "power4.in" })
    .fromTo(".pr h2,.pr .say", { y: 26 }, { y: 0, duration: 1, ease: "elastic.out(1.2,.3)", immediateRender: false })
    .fromTo(".clap", { "--r": "3deg" }, { "--r": "0deg", duration: 0.9, ease: "elastic.out(1.2,.3)", immediateRender: false }, "<");

  /* Ads: the headline closes in from both sides, steps draw in order, the goal lands last */
  gsap.from(".perf h2 span", { x: (i) => (i ? 1 : -1) * innerWidth * 0.7, ease: "power2.out", scrollTrigger: scrub(".perf", "top 80%", "top 15%") });
  $$(".bh").forEach((el) => gsap.from(el, { y: 60, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: enter(el, "top 88%") }));
  $$(".flow").forEach((ol) => {
    const steps = $$("li:not(.goal)", ol);
    gsap.timeline({ scrollTrigger: enter(ol) })
      .fromTo(steps, { "--l": 0 }, { "--l": 1, duration: 0.6, stagger: 0.28, ease: "power2.inOut" }, 0)
      .from(steps.flatMap((li) => [...li.children]), { y: 22, opacity: 0, duration: 0.5, stagger: 0.14, ease: "power3.out" }, 0.1)
      .from($(".goal", ol), { scale: 0.7, opacity: 0, duration: 0.8, ease: "back.out(2)" }, 0.95);
  });
  gsap.from(".fab li", { clipPath: "inset(100% 0% 0% 0%)", y: 50, duration: 1, stagger: 0.13, ease: "power4.out", scrollTrigger: enter(".fab", "top 88%") });

  /* Parcel drops, the daily sales count up */
  gsap.fromTo(".parcel", { "--y": "-110cqw", "--r": "-16deg" }, { "--y": "0cqw", "--r": "0deg", duration: 1.3, ease: "bounce.out", scrollTrigger: enter(".ecom", "top 55%") });
  ScrollTrigger.create({ ...enter("#cnt", "bottom bottom"), onEnter: () => roll($("#cnt"), 1.6) });

  /* Contact: the lens rolls in */
  gsap.from(".talk h2 span", { y: 160, rotation: (i) => (i ? 5 : -5), opacity: 0, duration: 1, stagger: 0.12, ease: "back.out(1.4)", scrollTrigger: enter(".talk h2", "top 85%") });
  gsap.fromTo(".lens2", { "--x": "-75cqw", "--r": "-400deg" }, { "--x": "0cqw", "--r": "0deg", ease: "power1.out", scrollTrigger: scrub(".talk", "top 60%", "bottom bottom") });
  gsap.from(".links a", { y: 60, opacity: 0, duration: 0.7, stagger: 0.1, ease: "back.out(1.6)", scrollTrigger: enter(".links", "top 98%") });

  /* Scroll speed: the sound bars get louder and the puppet swings */
  let loud = 1, a = 0, v = 0;
  const bars = $(".bars"), puppet = $(".puppet");
  const tick = (_t: number, ms: number) => {
    const dt = Math.min(ms, 50) / 1000, speed = gsap.utils.clamp(-60, 60, lenis.velocity);
    loud += (1 + Math.abs(speed) / 55 - loud) * Math.min(1, dt * 9);
    v += (-26 * a - 2.2 * v + speed * 1.6) * dt;
    a += v * dt;
    bars.style.setProperty("--v", loud.toFixed(3));
    puppet.style.setProperty("--r", `${a.toFixed(2)}deg`);
  };
  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}

function start() {
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const ac = new AbortController(), on = { signal: ac.signal };
  document.documentElement.classList.add("js");
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  frost();
  let w = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== w) { w = innerWidth; frost(); } }, on);
  const unobserve = observe();
  tabs(on, calm);
  showAll(on);

  /* The opening follows the scroll in CSS. Browsers without scroll timelines get the same moves from here. */
  if (!CSS.supports("animation-timeline:scroll()")) {
    const go = () => $(".open").style.setProperty("--p", Math.min(0.999, Math.max(0, scrollY / (innerHeight * 1.25))).toFixed(4));
    addEventListener("scroll", go, { ...on, passive: true });
    go();
  }

  const lenis = calm ? null : new Lenis({ lerp: 0.09 });
  const raf = (t: number) => lenis?.raf(t * 1000);
  let unmove: (() => void) | undefined, ctx: gsap.Context | undefined;
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
  }
  /* Words are split and positions measured once the real fonts are in */
  document.fonts.ready.then(() => {
    if (ac.signal.aborted) return;
    frost();
    if (lenis) ctx = gsap.context(() => { unmove = motion(lenis, on); });
  });

  return () => {
    ac.abort();
    unobserve();
    unmove?.();
    ctx?.revert();
    gsap.ticker.remove(raf);
    lenis?.destroy();
    $$(".blur").forEach((b) => b.remove());
  };
}

export default function Motion() {
  useEffect(start, []);
  return null;
}
