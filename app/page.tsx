import type { CSSProperties, ReactNode } from "react";
import { direction, hartaalComments, hartaalFans, hartaalLikes, hartaalReposts, hartaalTop, vhsComments, vhsFans, vhsLikes, vhsTop, type Fan, type Reel, type Row } from "./data";
import Motion from "./Motion";
import Music from "./Music";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const blank = { target: "_blank", rel: "noopener" };
const insta = (path: string) => `https://www.instagram.com/${path}/`;
const BAND = "I build brands. I direct reels. I make ads.\u00a0";

/** Sound bars: each one gets its own low, high and pace. */
const bars = Array.from({ length: 28 }, (_, i) => {
  const a = 0.1 + 0.16 * (1 + Math.sin(i * 1.7)), b = a + 0.2 + 0.34 * Math.abs(Math.sin(i * 2.3));
  return vars({ "--a": a.toFixed(2), "--b": b.toFixed(2), animationDuration: `${(0.7 + 0.6 * Math.abs(Math.cos(i * 1.3))).toFixed(2)}s` });
});

const Rise = ({ word }: { word: string }) => <span className="rise" aria-hidden="true">{[...word].map((c, i) => <i key={i} style={vars({ "--d": i })}>{c}</i>)}</span>;
const Tick = () => <svg className="tk" role="img" aria-label="Verified"><use href="#tick" /></svg>;
const Play = () => <svg aria-hidden="true"><use href="#play" /></svg>;
const Avatar = ({ av, name, size }: { av: string; name: string; size: number }) =>
  av ? <img className="av" src={`av/${av}.jpg`} alt="" width={size} height={size} loading="lazy" decoding="async" /> : <span className="av nof" aria-hidden="true">{name[0].toUpperCase()}</span>;
/** Colours the @mentions in a comment. */
const mentions = (s: string) => s.split(/(@[\w.]+)/).map((t, i) => (i % 2 ? <i key={i}>{t}</i> : t));

const PageHead = ({ img, name, note }: { img: string; name: string; note: string }) => (
  <div className="who1"><img src={img} alt="" width="60" height="60" loading="lazy" /><div><b>{name}</b><span>{note}</span></div><a className="go" href={insta(name)} {...blank}>Open page</a></div>
);
const Top3 = ({ reels }: { reels: Reel[] }) => (
  <ul className="top3">{reels.map(([title, views, code], i) => (
    <li key={code}><a href={insta(`reel/${code}`)} {...blank} aria-label={`Watch ${title}, ${views} views`}><span className={`cv c${i + 1}`}><b>{title}</b><Play /></span><span className="vw"><strong>{views}</strong> views</span></a></li>
  ))}</ul>
);
/** Clickable tabs. Motion.tsx switches them; `id` keeps each group's panels apart. */
const Tabs = ({ id, label, items, className = "" }: { id: string; label: string; items: { tab: string; body: ReactNode; className?: string }[]; className?: string }) => (
  <div className={className}>
    <div className="tabs" role="tablist" aria-label={label}>{items.map(({ tab }, i) => <button type="button" role="tab" key={tab} id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i ? -1 : 0}>{tab}</button>)}</div>
    <div className="panes">{items.map(({ tab, body, className: c = "" }, i) => <div className={`pane ${i ? "" : "on"} ${c}`} role="tabpanel" key={tab} id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`}>{body}</div>)}</div>
  </div>
);
/** Lists longer than `cut` fold behind a "Show all" button. */
function List({ rows, verb, cut = 6, pages }: { rows: Row[]; verb: string; cut?: number; pages?: [string, string][] }) {
  const long = rows.length > cut;
  return (
    <div className={`ig ${long ? "cut" : ""}`}>
      <ul>{rows.map(([av, name, verified, sub, text, code], i) => (
        <li key={i} className={i >= cut ? "x" : undefined}><Avatar av={av} name={name} size={38} />
          <div><p className="who"><b>{name}</b>{verified && <Tick />}{sub && <span>{sub}</span>}</p><p className={verb === "commented on" ? "tx" : "tx mu"}>{mentions(text)}</p></div>
          <a className="go" href={insta(`reel/${code}`)} {...blank} aria-label={`Open ${verb === "liked" ? "a" : "the"} reel ${name} ${verb}`}>Open reel</a></li>
      ))}</ul>
      {long && <button className="more" type="button" aria-expanded="false" data-n={rows.length}>Show all {rows.length}</button>}
      {pages && <div className="pages">{pages.map(([av, name]) => <span key={av}><Avatar av={av} name={name} size={26} /><b>{name}</b><Tick /></span>)}</div>}
    </div>
  );
}
const Fans = ({ fans, className }: { fans: Fan[]; className: string }) => (
  <ul className={`fol ${className}`}>{fans.map(([av, name, verified, role, handle]) => {
    const who = <><Avatar av={av} name={name} size={60} /><b>{name}{verified && <Tick />}</b>{role && <small>{role}</small>}</>;
    return <li key={av}>{handle ? <a href={insta(handle)} {...blank}>{who}</a> : <span>{who}</span>}</li>;
  })}</ul>
);
const Jobs = ({ items }: { items: [string, string][] }) => <dl className="jobs">{items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>;
/** Steps of an ad job; the last one is the goal card. */
const Flow = ({ steps }: { steps: [string, string][] }) => <ol className="flow">{steps.map(([t, d], i) => <li key={t} className={i === steps.length - 1 ? "goal" : undefined}><h3>{t}</h3><p>{d}</p></li>)}</ol>;

const event: { tab: string; reels: [img: string, views: string, code: string][]; text: string }[] = [
  { tab: "The countdown", reels: [["hype", "97.1K", "DUQWsMbFCKP"]], text: "A black and white film countdown that told everyone the special screening was about to start." },
  { tab: "Premiere night", reels: [["premiere", "114K", "DU0TGviCUn6"]], text: "The evening as it happened: the crowd, the screens and the two logos up on the wall." },
  { tab: "Interviews", reels: [["q1", "146K", "DUvIgyAjQm3"], ["q2", "109K", "DU8afLTky9A"], ["q3", "106K", "DU2-TWygJ_j"]], text: "On the spot at the premiere: who would you be from Kohrra?" },
];

export default function Page() {
  return (
    <>
<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
  <symbol id="tick" viewBox="0 0 40 40"><path fill="#0095f6" d="M20 2l4.700 3.500 5.800-.7 2.200 5.400 5.500 2.200-.8 5.800L40 20l-2.600 1.800.8 5.800-5.500 2.200-2.200 5.400-5.800-.7L20 38l-4.700-3.500-5.800.7-2.200-5.400-5.500-2.200.8-5.800L0 20l2.600-1.800-.8-5.800 5.500-2.200 2.200-5.400 5.800.7z" /><path fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M12.500 20.500l5.200 5.200 10-11" /></symbol>
  <symbol id="play" viewBox="0 0 24 24"><path fill="currentColor" d="M7 4.200v15.600c0 .8.900 1.300 1.600.9l12.200-7.800c.6-.4.6-1.300 0-1.700L8.600 3.300C7.900 2.900 7 3.400 7 4.200z" /></symbol>
  <symbol id="rep" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2.300" strokeLinecap="round" strokeLinejoin="round" d="M8 4L5 7l3 3M5 7h10a4 4 0 0 1 4 4v1M16 20l3-3-3-3M19 17H9a4 4 0 0 1-4-4v-1" /></symbol>
</svg>
<main>

{/* 1. The lens opens onto Direction */}
<div className="open" id="top">
  <div className="pin">
    <section className="scene" id="direction" aria-label="Direction">
      <h2 className="big" aria-label="Direction"><Rise word="DIRECTION" /></h2>
      <ul className="tiles">{direction.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
    </section>
    <section className="hero" aria-label="Vivek Rathod">
      <h1 className="sr">Vivek Rathod, Creative Director</h1>
      <div className="door a" aria-hidden="true" />
      <div className="door b" aria-hidden="true" />
      <div className="ttl" aria-hidden="true"><img src="img/v-title.webp" alt="" width="1500" height="389" fetchPriority="high" /></div>
      <div className="kid"><div className="float">
        <img className="me" src="img/v-me.webp" alt="Vivek Rathod as a torn paper cut-out, in dark sunglasses with his tongue out" width="1200" height="1477" fetchPriority="high" />
        <img className="arrow" src="img/v-arrow.webp" alt="" width="360" height="403" />
        <div className="label" role="img" aria-label="Creative Director, with a CTA patch that turns Director into Dictator"><img className="la" src="img/v-label.webp" alt="" width="1100" height="486" /><img className="lb" src="img/v-label2.webp" alt="" width="1100" height="486" /><img className="cta" src="img/v-cta-bold.webp" alt="" width="420" height="221" /></div>
        <div className="lens"><img src="img/lens.webp" alt="" width="859" height="849" fetchPriority="high" /></div>
      </div></div>
      <div className="band" aria-hidden="true"><p>{[0, 1, 2, 3].map((i) => <span key={i}>{BAND}</span>)}</p></div>
    </section>
  </div>
</div>
<section className="after">
  <p className="say">Good direction starts long before the camera. First I work out what the brand is and who it is talking to. Then I direct every second of the video to say exactly that.</p>
</section>

{/* 2. Story */}
<section className="story" id="story">
  <div className="in">
    <div className="mine"><img src="img/vivek.webp" alt="Vivek Rathod in glasses and a knitted jumper, arms crossed" width="800" height="1323" loading="lazy" /></div>
    <h2>Taste meets business</h2>
    <div className="txt">
      <p className="first">I did my MBA in marketing, and it taught me how brands grow. What it couldn’t teach me was how to make someone feel something. That part I had to go and learn by making things.</p>
      <p>So I made things. Reels, shoots, whole Instagram pages. I learnt what stops a thumb, what keeps a stranger watching, and how much one well placed pause can do in an edit.</p>
      <p>Then a harder question turned up. Beautiful work gets applause, but does it grow a business? I went looking for that answer too, and it changed the way I create. Every idea now has two jobs: be worth watching, and be worth paying for.</p>
      <div className="last">
        <p>That is where I work today, right in the spot where the two meet. Creativity is how I earn, and a brand that grows is how I know it worked.</p>
        <div className="meet" aria-hidden="true"><div className="taste"><b>Taste</b><i /></div><div className="biz"><b>Business</b></div></div>
      </div>
    </div>
  </div>
</section>

{/* 3. VHS */}
<section className="vhs" id="vhs">
  <div className="in">
    <h2 aria-label="VHS"><Rise word="VHS" /></h2>
    <PageHead img="img/vhs.jpg" name="vhs.mumbai" note="I ran the whole page" />
    <p className="say">Versova Homage Screening plays cult films in Mumbai, then sits down with the people who made them. I was its brand manager, and everything on its Instagram went through me.</p>
    <h3>Most watched tapes</h3>
    <Top3 reels={vhsTop} />
    <Jobs items={[
      ["Found the moments", "Went through interviews of one to two hours and picked the parts worth sharing."],
      ["Directed the cuts", "The hook, the order, which line stays and where it ends."],
      ["Built the look", "Font, frame, colour, thumbnails, stories and highlight covers."],
      ["Ran the page", "Posting, captions, credits, DMs and where the brand goes next."],
    ]} />
  </div>
</section>

<section className="wall wv" id="vhs-people">
  <div className="in">
    <div className="wash"><h2>The film people showed up</h2></div>
    <div className="duo">
      <div className="even"><span className="pf"><img src="av/maakasamdilipjoshi.jpg" alt="" width="68" height="68" loading="lazy" /><svg aria-hidden="true"><use href="#rep" /></svg></span><p>Even Dilip Joshi reposted. Twice.</p><div><a className="go" href={insta("reel/DWq1GBSlXOr")} {...blank}>Open reel 1</a><a className="go" href={insta("reel/DWv88f1GQF3")} {...blank}>Open reel 2</a></div></div>
      <Tabs id="vhs" label="Who reacted to the VHS reels" className="lists" items={[
        { tab: "Comments", body: <List rows={vhsComments} verb="commented on" /> },
        { tab: "Likes", body: <List rows={vhsLikes} verb="liked" pages={[["coffee_n_cinema", "coffee.n.cinema"], ["ind_igenous", "ind.igenous"]]} /> },
      ]} />
    </div>
    <h3 className="ft">And they follow VHS</h3>
    <Fans fans={vhsFans} className="f14" />
  </div>
</section>

{/* 4. Netflix: the opening ident plays, then the section takes its place */}
<div className="ident" aria-hidden="true"><div className="stage">
  <canvas id="beams" />
  <p id="nx"><span>VHS Mumbai with </span><span id="nn">N</span><span>etflix</span></p>
</div></div>
<section className="nf" id="netflix">
  <div className="in">
    <p className="marks"><img className="mv" src="img/vhs-logo.webp" alt="VHS" width="740" height="516" loading="lazy" /><i>×</i><img className="mn" src="img/n.png" alt="Netflix" width="95" height="169" loading="lazy" /></p>
    <h2>The screening collab</h2>
    <div className="nt"><p className="say">VHS and Netflix came together for the premiere of Kohrra Season 2. We screened the first two episodes on 10 February 2026, one night before they were released.</p>
    <p className="body">I directed every reel from the event: the hype before it, the premiere night itself, and the on the spot interviews.</p></div>
    <Tabs id="event" label="Reels from the event" items={event.map((e) => ({ tab: e.tab, className: e.reels.length > 1 ? "" : "one", body: <>
      <ul>{e.reels.map(([img, views, code]) => <li key={code}><a href={insta(`reel/${code}`)} {...blank} aria-label={`Watch the ${e.tab.toLowerCase().replace("the ", "")} reel on Instagram, ${views} views`}><span className="ec"><img src={`ev/${img}.jpg`} alt="" width="400" height="640" loading="lazy" /><Play /></span><span className="vw"><strong>{views}</strong> views</span></a></li>)}</ul>
      <p>{e.text}</p>
    </> }))} />
    <div className="story1">
      <span className="segs" aria-hidden="true"><i /><i /><i /></span>
      <span className="ring"><img src="img/n.png" alt="" width="95" height="169" loading="lazy" /></span>
      <p>Netflix reshared the reels I directed on its Stories</p>
      <span className="minis" aria-hidden="true"><img src="ev/q1.jpg" alt="" width="400" height="640" loading="lazy" /><img src="ev/premiere.jpg" alt="" width="400" height="640" loading="lazy" /></span>
    </div>
  </div>
</section>

{/* 5. Hartaal */}
<section className="har" id="hartaal">
  <div className="in">
    <h2 aria-label="Hartaal"><Rise word="HARTAAL" /></h2>
    <img className="mic" src="img/mic.webp" alt="A stage microphone" width="616" height="966" loading="lazy" />
    <div className="bars" aria-hidden="true">{bars.map((style, i) => <i key={i} style={style} />)}</div>
    <div className="cols">
      <PageHead img="img/hartaal.jpg" name="hartaal.live" note="I ran it with my team" />
      <p className="say">A home for musicians who have the talent but not the followers yet.</p>
      <h3>Most watched</h3>
      <Top3 reels={hartaalTop} />
      <p className="body">The page began with no format at all, so my team and I tested until one worked: moments from music podcasts that teach you something, with a hook, a clear point and a reason to join. We also started Soundcheck, our own interview series, with Nanku as the first guest.</p>
    </div>
  </div>
</section>

<section className="wall wh" id="hartaal-people">
  <div className="in">
    <h2>Guess who’s in the comments</h2>
    <Tabs id="hartaal" label="Who reacted to the Hartaal reels" className="lists" items={[
      { tab: "Comments", body: <List rows={hartaalComments} verb="commented on" /> },
      { tab: "Likes", body: <List rows={hartaalLikes} verb="liked" pages={[["inqalab_in", "inqalab.in"]]} /> },
      { tab: "Reposts", body: <List rows={hartaalReposts} verb="reposted" /> },
    ]} />
    <h3 className="ft">And they follow Hartaal</h3>
    <Fans fans={hartaalFans} className="f9" />
  </div>
</section>

{/* 6. Kathputli */}
<section className="kath" id="kathputli">
  <div className="in">
    <h2 lang="hi">कठपुतली</h2>
    {/* FILM: when the 9:16 reel is ready, put <video src="/reels/kathputli.mp4" poster="/reels/kathputli.jpg" controls playsInline preload="none" /> inside .film */}
    <div className="hang"><img className="puppet" src="img/puppet.webp" alt="A Rajasthani string puppet in a turban and a mirror-work skirt" width="573" height="1277" loading="lazy" /><div className="film" /></div>
    <div className="cap"><p className="say">A film about transparency, told through an art that is dying out.</p><p>Logam planned one film for each of its values. For transparency we scouted artists and shot kathputli, the old Indian craft where you can always see the strings. I directed the shoot and the edit.</p></div>
  </div>
</section>

{/* 7. Actor */}
<section className="pr" id="actor">
  <div className="in">
    <h2><small>PR for an</small><span className="sr"> Actor</span><Rise word="ACTOR" /></h2>
    <img className="clap" src="img/clap.webp" alt="A clapperboard for a Netflix series. The actor's name is covered with a red bar" width="658" height="781" loading="lazy" />
    <p className="say">The name stays under NDA. The work doesn’t.</p>
    <Jobs items={[
      ["The feed", "Which photos went up, how each one was edited, when it was posted and with what music."],
      ["The praise", "I watched the interviews and cut the moments where people praised the work."],
      ["The influencers", "I looked after how the influencer reels were edited."],
    ]} />
  </div>
</section>

{/* 8. Performance marketing */}
<section className="perf" id="ads">
  <div className="in">
    <h2><span>Directed</span><span>to sell</span></h2>
    <p className="say">These ads were made for performance marketing. Every hook, angle, zoom and cut was picked to bring in orders and a healthy ROAS, so the brand stays profitable.</p>
    <p className="body">Creativity stops the scroll. Sales decide what runs again.</p>
  </div>
</section>
<section className="orc" id="orchin">
  <div className="in">
    <div className="bh"><h2>Orchin</h2><p>Clothing ads made for performance marketing. I directed the shoots and ran the edit.</p></div>
    <Flow steps={[
      ["Before the shoot", "Picked the references, the angles and the order of shots, starting from who is buying and at what price."],
      ["On the shoot", "Decided which product to cover and how: the framing, the zooms and the details that make someone want it."],
      ["In the edit", "Led the cut and matched every ad to the brand, the price point and the persona it was for."],
      ["The goal", "Orders and ROAS. An ad that looks good but doesn’t sell isn’t finished."],
    ]} />
  </div>
</section>
<section className="svn" id="seven">
  <div className="in">
    <div className="bh"><h2><img src="img/seven.png" alt="7ate9" width="480" height="347" loading="lazy" /></h2><p>Clothing. The full creative side of its ads.</p></div>
    <ul className="fab">{["Linen", "Jacquard", "Jeans"].map((f) => <li key={f}><img src={`img/f-${f.toLowerCase()}.webp`} alt="" width="420" height="520" loading="lazy" /><b>{f}</b></li>)}</ul>
    <Flow steps={[
      ["Before the shoot", "References, scripts, which products to push and which influencers fit the brand."],
      ["On the shoot", "Guided models and influencers, and directed the studio shoots: angles, product coverage, zooms."],
      ["In the edit", "15 to 20 ads in every lot. I reviewed each one, kept a sheet of remarks, and set the text and music."],
      ["The goal", "Same as always: ads that run, bring ROAS and pay for themselves."],
    ]} />
  </div>
</section>
<section className="ecom" id="ecommerce">
  <div className="in">
    <img className="parcel" src="img/parcel.webp" alt="A delivery parcel with a shipping label" width="700" height="560" loading="lazy" />
    <h2>An e-commerce product brand</h2>
    <p className="count"><strong id="cnt">₹1,00,000</strong><span>a day, up from zero, in one and a half months of ads</span></p>
    <p className="body">I was the brand manager: client calls, scripts, founder videos, how many creatives to make and where the budget went.</p>
  </div>
</section>

{/* 9. Contact */}
<section className="talk" id="contact">
  <div className="in">
    <h2><span>Talk</span><span>to me</span></h2>
    <img className="lens2" src="img/lens.webp" alt="" width="859" height="849" loading="lazy" />
    <div className="links">
      <a href={insta("v1vek.wav")} {...blank}><span>Instagram</span><b>@v1vek.wav</b></a>
      <a href="https://wa.me/919313541614" {...blank}><span>WhatsApp</span><b>93135 41614</b></a>
      <a href="mailto:vivekrathod1905@gmail.com"><span>Email</span><b>vivekrathod1905@gmail.com</b></a>
    </div>
  </div>
</section>
</main>
<Music />
<Motion />
    </>
  );
}
