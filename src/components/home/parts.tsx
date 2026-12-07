"use client";

import Swoosh from "./Swoosh";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

/** Glue the last two words together so a paragraph never ends on a lone word
 *  (backs up `text-wrap: pretty`, which not every browser supports yet). */
const noOrphan = (text: string) => text.replace(/\s+(\S+)\s*$/, "\u00a0$1");

/* ───────────── Stat number: ticks up while its gradient sweeps in ───────────── */
export function StatTicker({ value, suffix, grad, delay = 0, className = "" }: { value: number; suffix: string; grad: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setN(value);
        setOn(true);
        return;
      }
      t = setTimeout(() => {
        setOn(true);
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1800);
          setN(Math.round((1 - Math.pow(1 - p, 4)) * value));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }, delay);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [value, delay]);
  return (
    <p
      ref={ref}
      aria-label={`${value}${suffix}`}
      className={`grad-text tabular-nums ${className}`}
      style={{
        backgroundImage: `${grad}, linear-gradient(#fff, #fff)`,
        backgroundRepeat: "no-repeat",
        backgroundSize: on ? "100% 100%, 100% 100%" : "0% 100%, 100% 100%",
        opacity: on ? 1 : 0.15,
        transition: "background-size 1.8s cubic-bezier(0.16,1,0.3,1), opacity 0.5s ease",
      }}
    >
      {n}
      {suffix}
    </p>
  );
}

/* ───────────── Why now / What we are / Why we win ─────────────
   The copy and the visual run on their own clocks (Figma "Why, what and why"):
   the accordion opens one item after another (and on click), while the phone
   keeps swapping game videos — with a swoosh drawing behind it — on its own loop. */
export const STORY = [
  {
    title: ["Why now."],
    body: [
      "First, came text. Then photos, and videos. Each was a new way to create, and each took off only when technology could put it in everyone’s hands. Once everyone’s phone had a camera, photos and videos became the dominant forms of expression. Today, AI is doing the same for interactive content. For the first time in more than a decade, a truly new content category is emerging.",
      "Making something people can play, explore, or even just chat with used to take an entire team of coders, artists, musicians, and designers. Now all it takes is an idea —and Astrocade is where people share it.",
    ],
  },
  {
    title: ["What we are and", "where we’re headed."],
    body: [
      "We’re starting with games. Today, anyone can describe an idea on Astrocade and play it minutes later. Our algorithm presents it to players most likely to enjoy it, and creators earn every time someone plays. But games are just the start: creators across our platform are exploring new categories of interactive play, from simulations to AI companions to educational games to memes",
    ],
  },
  {
    title: ["Why we win."],
    body: [
      "AI can be used to make games, but only from models trained on code. At Astrocade, we’re developing the first frontier model trained on fun: built from the ground up within our platform, with each step of creation and every moment of play helping to make both better. Every day, our models learn from real-world experience how to make things more fun, while every player gets a feed more finely personalized to them, from tested classics to games created just minutes ago. It’s how we empower more creators, bring more players, and ensure the next creation is always better than the last.",
    ],
  },
];
// swooshes behind the phone (positions on the 1440 × 1205 Figma frame)
const SWOOSH_LAYERS = [
  { name: "whynow" as const, box: { left: 650, top: 374, width: 3397, height: 631 }, img: { width: 3379, height: 452 }, rot: 3.04, flip: true },
  { name: "violet" as const, box: { left: 664, top: 76, width: 2032, height: 805 }, img: { width: 2032, height: 805 }, rot: 0, flip: false },
  { name: "blue" as const, box: { left: 665, top: 494, width: 2465, height: 342 }, img: { width: 2465, height: 342 }, rot: 0, flip: false },
];
const PHONE_VIDEOS = ["daydream-arena", "papercut-io", "frozen-harbor", "horizen", "zombie-miner"];
const COPY_MS = 8000;
const VISUAL_MS = 4500;

/** Runs `n` steps every `ms` while `root` is on screen; `restart` resets the clock. */
function useCycle(n: number, ms: number, root: RefObject<HTMLElement | null>, threshold = 0.3, enabled = true) {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const on = useRef(false);
  const restart = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = on.current ? setInterval(() => setI((a) => (a + 1) % n), ms) : null;
  };
  useEffect(() => {
    if (!enabled) return;
    const io = new IntersectionObserver(([e]) => {
      on.current = e.isIntersecting;
      setVisible(e.isIntersecting);
      restart();
    }, { threshold });
    io.observe(root.current!);
    return () => {
      io.disconnect();
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { i, setI, restart, visible };
}

/** Phone + swooshes, laid out on the 1440 Figma frame (scale the parent for mobile). */
export function WhyVisual() {
  const root = useRef<HTMLDivElement>(null);
  const { i: v, visible } = useCycle(PHONE_VIDEOS.length, VISUAL_MS, root, 0.2);
  const sw = v % SWOOSH_LAYERS.length;
  return (
    <div ref={root} className="absolute left-0 top-0 h-[1205px] w-[1440px]">
      {SWOOSH_LAYERS.map((s, i) => (
        <div key={s.name} className={`pointer-events-none absolute flex items-center justify-center ${visible && i === sw ? "is-in" : ""}`} style={s.box}>
          <Swoosh
            name={s.name}
            className="max-w-none shrink-0"
            style={{ width: s.img.width, height: s.img.height, rotate: `${s.rot}deg`, scale: s.flip ? "-1 1" : undefined, ["--cycle" as string]: `${VISUAL_MS}ms` }}
          />
        </div>
      ))}
      <div className="absolute left-[967.5px] top-[207px] h-[640px] w-[295.56px] rounded-[18.53px] bg-[#122346]" />
      <div className="absolute left-[899px] top-[270.75px] h-[640px] w-[295.56px] overflow-hidden rounded-[18.53px] bg-navy">
        {PHONE_VIDEOS.map((g, i) => {
          const n = PHONE_VIDEOS.length;
          const offset = ((i - v) % n + n) % n; // 0 = current
          const pos = offset === 0 ? "0%" : offset === 1 ? "100%" : "-100%";
          return (
            <video
              key={g}
              src={`/video/games/${g}.mp4`}
              poster={`/video/games/${g}.jpg`}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              className="absolute inset-0 size-full object-cover"
              style={{ translate: `0 ${pos}`, transition: offset === 1 ? "none" : "translate 0.8s cubic-bezier(0.65,0,0.35,1)" }}
            />
          );
        })}
      </div>
    </div>
  );
}

/** Opens item 0, 1, 2 as the top of `root` scrolls up past the middle of the screen,
 *  one item per `step` px. A click can open any item; scrolling on to the next
 *  step takes over again. */
/** Mobile: the accordion pins mid-screen while each next PIN_STEP px of scroll opens the next item. */
const PIN_STEP = 380;
function usePinnedStep(n: number, root: RefObject<HTMLElement | null>, enabled: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const top = root.current!.getBoundingClientRect().top;
      setI(Math.max(0, Math.min(n - 1, Math.floor(-top / PIN_STEP))));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [n, root, enabled]);
  /** tapping a title scrolls to that item's spot, so scrolling on carries on from there */
  const go = (k: number) => {
    const top = root.current!.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + k * PIN_STEP + (k ? PIN_STEP / 2 : 0), behavior: "smooth" });
  };
  return { i, go };
}

/** Centres the accordion below the nav; if it is taller than the screen, keeps the open title in view instead. */
function PinnedCenter({ active, className, children }: { active: number; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const place = () => {
      const top = 80;
      const avail = innerHeight - top - 16;
      const h = el.offsetHeight;
      const item = el.children[active] as HTMLElement | undefined;
      const y = h <= avail ? (avail - h) / 2 : Math.max(avail - h, -(item?.offsetTop ?? 0));
      el.style.transform = `translateY(${top + y}px)`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    addEventListener("resize", place);
    return () => {
      ro.disconnect();
      removeEventListener("resize", place);
    };
  }, [active]);
  return (
    <div ref={ref} className={`w-full transition-transform duration-700 ease-[var(--ease-out-expo)] ${className}`}>
      {children}
    </div>
  );
}

export function WhyCopy({ mobile = false, className = "", style }: { mobile?: boolean; className?: string; style?: CSSProperties }) {
  const root = useRef<HTMLDivElement>(null);
  const timed = useCycle(STORY.length, COPY_MS, root, 0.3, !mobile);
  const pinned = usePinnedStep(STORY.length, root, mobile);
  const active = mobile ? pinned.i : timed.i;
  const setI = mobile ? pinned.go : timed.setI;
  const restart = mobile ? () => {} : timed.restart;
  const items = (
    <>
      {STORY.map((s, i) => {
        const open = i === active;
        return (
          <div key={s.title[0]} className={i ? "border-t border-white/20" : ""}>
            <button
              type="button"
              onClick={() => {
                setI(i);
                restart();
              }}
              aria-expanded={open}
              className={`block w-full text-left font-medium transition-opacity duration-500 ${mobile ? "text-[24px] leading-[1.12] tracking-[-0.025em]" : "text-[32px] leading-[1.12] tracking-[-0.025em]"} ${open ? "opacity-100" : "opacity-20 hover:opacity-50"} ${
                mobile ? `${i ? "pt-10" : ""} ${open ? "pb-6" : "pb-10"}` : `${i ? "pt-[50px]" : ""} ${open ? "pb-[45px]" : "pb-[50px]"}`
              }`}
            >
              {s.title.map((t) => (
                <span key={t} className="block">
                  {t}
                </span>
              ))}
            </button>
            <div className="grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)]" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
              <div className="overflow-hidden">
                <div
                  className={`flex flex-col gap-[1.7em] leading-[1.7] text-muted transition-[opacity,translate] duration-700 ${mobile ? "pb-10 text-[14px]" : "w-[446px] pb-24 text-[16px]"}`}
                  style={{ opacity: open ? 1 : 0, translate: open ? "0 0" : "0 16px", transitionDelay: open ? "200ms" : "0ms" }}
                >
                  {s.body.map((p) => (
                    <p key={p.slice(0, 16)}>{noOrphan(p)}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
  if (!mobile)
    return (
      <div ref={root} className={className} style={style}>
        {items}
      </div>
    );
  return (
    <div ref={root} style={{ height: `calc(100svh + ${STORY.length * PIN_STEP}px)`, ...style }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <PinnedCenter active={active} className={className}>
          {items}
        </PinnedCenter>
      </div>
    </div>
  );
}

/* ───────────── Founders: + reveals the bio under the card ───────────── */
export const FOUNDERS = [
  { name: "Amir Sadeghian", role: "Chief Executive Officer", bio: "Founding Director of AI at Aibee, a unicorn AI company (backed by Sequoia China) providing AI solutions for different business verticals. PhD, Stanford University.", img: "/img/home/founder-amir.webp" },
  { name: "Ali Sadeghian", role: "Chief Technology Officer", bio: "AI at Google Research. PhD, University of Florida.", img: "/img/home/founder-ali.webp" },
  { name: "Fei-Fei Li", role: "Co-Founder & AI Strategist", bio: "Godmother of AI. Sequoia Professor of Computer Science at Stanford University.", img: "/img/home/founder-feifei.webp" },
];

function PlusButton({ open, label, onClick }: { open: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-label={`${open ? "Hide" : "Show"} bio: ${label}`}
      className="flex size-10 shrink-0 items-center justify-center rounded-full border-[0.25px] border-white backdrop-blur-[14px] transition-colors hover:bg-white/10"
    >
      <span aria-hidden className="relative block size-4">
        <span className="absolute left-[3.33px] top-[7px] h-[2px] w-[9.33px] rounded-full bg-white" />
        <span className={`absolute left-[7px] top-[3.33px] h-[9.33px] w-[2px] rounded-full bg-white transition-transform duration-300 ${open ? "rotate-90 scale-y-0" : ""}`} />
      </span>
    </button>
  );
}

export function Founders({ mobile = false }: { mobile?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={mobile ? "flex flex-col gap-10" : "flex gap-[19px]"}>
      {FOUNDERS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.name} className={`group a-up ${mobile ? "w-full" : "w-[403px]"}`} style={{ ["--d" as string]: `${i * 0.12}s` }}>
            <div className="relative aspect-square overflow-hidden rounded-[20px] bg-navy">
              <img src={f.img} alt={f.name} className="absolute inset-0 size-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-has-[button:hover]:scale-[1.04]" />
            </div>
            <div className={`flex items-center justify-between ${mobile ? "mt-6" : "mt-4 px-5"}`}>
              <div className="flex flex-col gap-1 text-white">
                <span className={`font-semibold leading-none ${mobile ? "text-[16px]" : "text-[18px]"}`}>{f.name}</span>
                <span className={`leading-[1.7] ${mobile ? "text-[14px]" : "text-[16px]"}`}>{f.role}</span>
              </div>
              <PlusButton open={isOpen} label={f.name} onClick={() => setOpen(isOpen ? null : i)} />
            </div>
            <div className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
              <div className="overflow-hidden">
                <p
                  className={`pt-6 leading-[1.7] text-white/70 transition-opacity duration-500 ${mobile ? "text-[14px]" : "w-[383px] px-5 text-[16px]"}`}
                  style={{ opacity: isOpen ? 1 : 0 }}
                >
                  {noOrphan(f.bio)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ───────────── Our Story: 3 boxes grow in once, then keep trading places ─────────────
   (Figma "Our Story" states; each box stays in its column and slides up/down) */
// exact 320px grid so boxes in a row share the same top and bottom and meet edge to edge
const ROW = [172, 490]; // bottom row ends flush with the section (810)
const GRID_STATES = [
  [ROW[1], ROW[0], ROW[0]],
  [ROW[1], ROW[1], ROW[0]],
  [ROW[0], ROW[1], ROW[1]],
];
const GRID_X = [601, 921, 1241];
/** 20px corners, except the corners a box shares with a neighbour in the same row (they meet square). */
function gridRadius(tops: number[], i: number) {
  const same = (j: number) => j >= 0 && j < tops.length && tops[j] === tops[i];
  const l = same(i - 1) ? 0 : 20;
  const r = same(i + 1) ? 0 : 20;
  return `${l}px ${r}px ${r}px ${l}px`;
}
const GRID_ORIGIN = ["origin-top-right", "origin-bottom-left", "origin-bottom-left"];

export function StoryGrid() {
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval> | undefined;
    let wait: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !id && !wait) {
        // let the boxes finish growing in before they start to move
        wait = setTimeout(() => {
          wait = undefined;
          setState((s) => (s + 1) % GRID_STATES.length);
          id = setInterval(() => setState((s) => (s + 1) % GRID_STATES.length), 3200);
        }, 2600);
      } else if (!e.isIntersecting) {
        clearTimeout(wait);
        wait = undefined;
        clearInterval(id);
        id = undefined;
      }
    }, { threshold: 0.25 });
    io.observe(root.current!);
    return () => {
      io.disconnect();
      clearTimeout(wait);
      clearInterval(id);
    };
  }, []);
  const content: ReactNode[] = [
    <video key="g1" src="/video/games/tiny-planet-chopper.mp4" poster="/img/home/grid1.webp" muted loop playsInline autoPlay className="size-full object-cover" />,
    <img key="g2" src="/img/home/grid2.webp" alt="" className="size-full" />,
    <img key="g3" src="/img/home/grid3-star.webp" alt="" className="absolute left-[4.15px] top-[20.25px] h-[278px] w-[311px] max-w-none" />,
  ];
  return (
    <div ref={root} className="absolute inset-0">
      {GRID_X.map((x, i) => (
        <div
          key={i}
          className="absolute size-[320px]"
          style={{ left: x, top: GRID_STATES[state][i], transition: "top 1.1s cubic-bezier(0.65,0,0.35,1)" }}
        >
          <div className={`grid-in relative size-full overflow-hidden ${GRID_ORIGIN[i]} ${i === 2 ? "bg-blue" : ""}`}
            style={{ ["--d" as string]: `${0.4 + i * 0.2}s`, borderRadius: gridRadius(GRID_STATES[state], i), transition: "border-radius 0.5s" }}>
            {content[i]}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ───────────── End module: 3 boxes resize through 3 storyboard states, on repeat ───────────── */
export type Box = { x: number; y: number; s: number };
// [raft video, domino video, green image] — Figma "End 4" → "End 1" → "End 5"
export const END_STATES: Box[][] = [
  [{ x: 1235, y: 51, s: 294 }, { x: 730, y: 345, s: 505 }, { x: 560, y: 673, s: 150 }],
  [{ x: 1079, y: -21, s: 450 }, { x: 730, y: 429, s: 349 }, { x: 560, y: 581, s: 150 }],
  [{ x: 1235, y: -49, s: 435 }, { x: 1035, y: 386, s: 200 }, { x: 619, y: 386, s: 396 }],
];
// mobile "Ending" frames (375 wide). The raft box sits at x 266 (Figma: 251) so it
// keeps a 16px gap from the Google Play badge, which ends at x 250.
export const END_STATES_MOBILE: Box[][] = [
  [{ x: 266, y: 310, s: 225 }, { x: 77, y: 535, s: 174.5 }, { x: -8, y: 611, s: 75 }],
  [{ x: 266, y: 359, s: 177 }, { x: 168, y: 535, s: 83 }, { x: -17, y: 535, s: 175 }],
  [{ x: 266, y: 441, s: 98.5 }, { x: 76, y: 535, s: 175 }, { x: -16, y: 535, s: 82 }],
];

export function EndBoxes({ states = END_STATES, radius = 20 }: { states?: Box[][]; radius?: number }) {
  const [state, setState] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !id) id = setInterval(() => setState((s) => (s + 1) % states.length), 3000);
      else if (!e.isIntersecting && id) {
        clearInterval(id);
        id = undefined;
      }
    });
    io.observe(root.current!);
    return () => {
      io.disconnect();
      if (id) clearInterval(id);
    };
  }, [states.length]);
  const boxes = states[state];
  const content: ReactNode[] = [
    <video key="raft" src="/video/games/drift-market.mp4" poster="/video/games/drift-market.jpg" muted loop playsInline autoPlay className="size-full object-cover" />,
    <video key="domino" src="/video/games/one-little-push.mp4" poster="/video/games/one-little-push.jpg" muted loop playsInline autoPlay className="size-full object-cover" />,
    <img key="green" src="/img/home/end-grid1.webp" alt="" className="absolute left-1/2 top-[calc(50%-7%)] h-[244%] w-[137%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" />,
  ];
  const ease = "1.1s cubic-bezier(0.65,0,0.35,1)";
  return (
    <div ref={root} className="absolute inset-0">
      {boxes.map((b, i) => (
        <div
          key={i}
          className={`absolute overflow-hidden ${i === 2 ? "bg-neon" : "bg-navy"}`}
          style={{ left: b.x, top: b.y, width: b.s, height: b.s, borderRadius: radius, transition: `left ${ease}, top ${ease}, width ${ease}, height ${ease}` }}
        >
          {content[i]}
        </div>
      ))}
    </div>
  );
}
