import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import InView from "@/components/InView";
import StoryLines from "./StoryLines";
import { END_STATES_MOBILE, EndBoxes, Founders, StatTicker, StoryGrid, WhyCopy, WhyVisual } from "./parts";
import { ANGELS, APP_STORE_URL, Mask, PLAY_STORE_URL, STATS, StoreBadge } from "./shared";

/**
 * Homepage below the `lg` breakpoint (Figma "Mobile", 375 wide).
 * Copy flows normally; artwork that is placed on the Figma frame (Our Story
 * boxes, the phone, the ending boxes) sits on a 375px board scaled to the phone.
 */

const d = (s: number, extra: Record<string, string> = {}) => ({ ["--d" as string]: `${s}s`, ...extra });

/** A 375 × `height` Figma board, scaled to the phone width. */
function Board({ height, children, className = "", style }: { height: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`mstage ${className}`} style={{ height: `calc(${height}px * var(--ms))`, ...style }}>
      <div className="mstage-inner" style={{ height }}>
        {children}
      </div>
    </div>
  );
}

const MOBILE_FOOTER = [
  [["Our Story", "/our-story"], ["Careers", "/careers"], ["Blog", "/blog"], ["Press", "/press"]],
  [["Privacy Policy", "/privacy"], ["Terms of Services", "/terms"]],
];

export default function MobileHome() {
  return (
    <div className="lg:hidden">
      {/* ── Stats ── */}
      <section className="mx-auto flex max-w-[560px] flex-col items-center gap-14 px-5 pt-16 text-center font-medium">
        {STATS.map((s, i) => (
          <InView key={s.label} className="flex flex-col items-center gap-14" threshold={0.5}>
            {i > 0 && <div className="a-fade h-px w-[151px] bg-white/20" />}
            <div className="flex flex-col items-center gap-6">
              <StatTicker value={s.value} suffix={s.suffix} grad={s.grad} className="-mb-2 pb-2 text-[80px] leading-[0.95] tracking-[-0.06em]" />
              <p className="a-up text-[24px] leading-[1.12] tracking-[-0.025em] text-white" style={d(0.1, { "--y": "16px" })}>
                {s.label}
              </p>
            </div>
          </InView>
        ))}
      </section>

      {/* ── Investors ── */}
      <InView className="mx-auto flex max-w-[560px] flex-col items-center gap-8 px-5 pt-[132px]">
        <p className="a-up text-[32px] font-medium leading-none tracking-[-0.06em]">Investors</p>
        <div className="a-up flex w-[335px] flex-wrap items-center justify-center gap-x-16 gap-y-6 opacity-80" style={d(0.15, { "--y": "16px" })}>
          <img src="/img/home/sequoia.png" alt="Sequoia" className="h-[17.4px] w-[131.8px]" />
          <Mask src="/img/home/peakxv-mask.png" w={103.7} h={36} alt="Peak XV" />
          <img src="/img/home/sea.png" alt="Sea" className="h-9 w-[91px]" />
          <img src="/img/home/google.png" alt="Google" className="h-[26.5px] w-[80.4px]" />
          <Mask src="/img/home/g-mask.png" w={47.8} h={31.5} alt="Google AI Futures Fund" />
          <img src="/img/home/nvidia.png" alt="NVIDIA" className="h-[21.75px] w-[117px]" />
          <img src="/img/home/conviction.png" alt="Conviction" className="h-[23.5px] w-[120.6px]" />
        </div>
      </InView>

      {/* ── Angels ── */}
      <InView className="mx-auto flex max-w-[560px] flex-col items-center gap-8 px-5 pt-[152px] text-center" threshold={0.1}>
        <p className="a-up text-[32px] font-medium leading-none tracking-[-0.06em]">Angels</p>
        <div className="grid grid-cols-[158px_158px] items-start justify-center gap-x-2 gap-y-6">
          {ANGELS.map(([name, title], i) => (
            <div key={name} className="a-up flex flex-col items-center gap-0.5" style={d((i % 2) * 0.08 + Math.floor(i / 2) * 0.05, { "--y": "16px" })}>
              <p className="text-[18px] font-semibold">{name}</p>
              <p className="text-[14px] leading-[1.7] text-cloud">{title}</p>
            </div>
          ))}
        </div>
      </InView>

      <InView className="mx-auto max-w-[560px] px-5 pt-[152px]" threshold={0.5}>
        <p className="a-up text-center text-[32px] font-medium leading-none tracking-[-0.06em]">…and the people who built the Internet’s biggest platforms</p>
      </InView>

      {/* ── Our Story: outline ripples in once; the 3 boxes keep moving ── */}
      <InView className="mt-[152px] overflow-hidden bg-navy" threshold={0.2}>
        <div className="mx-auto flex max-w-[560px] flex-col gap-6 px-5 pt-10">
          <div className="flex flex-col gap-4">
            <p className="a-up text-[18px] font-medium leading-[1.12] tracking-[-0.025em] text-neon">Our Story</p>
            <h2 className="a-up text-[32px] font-medium leading-none tracking-[-0.06em] [text-wrap:wrap]" style={d(0.1)}>
              We’re on a mission to share fun with the world
            </h2>
          </div>
          <p className="a-up text-[17px] leading-[1.55] text-white" style={d(0.2)}>
            Astrocade is where anyone can create, share, and play games and interactive content.
          </p>
        </div>
        {/* the desktop artwork at half size (Figma: star + grid scaled 50%), pulled up
            88px so the gap between the copy and the boxes is half of Figma's 177px */}
        <Board height={408}>
          <div className="absolute left-0 top-0 h-[810px] w-[1440px] origin-top-left" style={{ transform: "translate(-313.5px, 3px) scale(0.5)" }}>
            <div className="absolute flex items-center justify-center" style={{ left: -82.9, top: -161, width: 1810.8, height: 1622.7 }}>
              <StoryLines className="h-[1629.7px] w-[1408.4px] max-w-none shrink-0 rotate-[-81.95deg]" />
            </div>
            <StoryGrid />
          </div>
        </Board>
      </InView>

      {/* ── Why now: phone (own loop) above the accordion copy ── */}
      <Board height={530}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ transform: "translate(-405.9px, -41.7px) scale(0.5494)" }}>
          <WhyVisual />
        </div>
      </Board>
      <WhyCopy mobile className="relative mx-auto max-w-[560px] px-5" />

      {/* ── Meet the founders ── */}
      <InView className="mx-auto flex max-w-[560px] flex-col gap-6 px-5 pt-14" threshold={0.05}>
        <h2 className="a-up text-center text-[24px] font-medium leading-[1.12] tracking-[-0.025em]">Meet the founders</h2>
        <Founders mobile />
      </InView>

      {/* ── Ending: boxes grow and shrink on repeat ── */}
      <InView className="relative mt-[120px] overflow-hidden bg-navy" threshold={0.2}>
        {/* copy sits outside the scaled board so it stays the hero's size on wider phones */}
        <div className="relative z-10 mx-auto pt-20 flex max-w-[560px] flex-col items-start gap-10 px-[30px]">
          <h2 className="a-up w-[335px] text-[56px] font-medium leading-[0.95] tracking-[-0.035em]">
            Play
            <br />
            <span className="text-neon">Astrocade</span>
            <br />
            today
          </h2>
          <div className="a-up flex flex-col items-start gap-3 [zoom:0.75]" style={d(0.15)}>
            <StoreBadge href={APP_STORE_URL} icon="/img/home/badge-apple.svg" iconW={27.9} iconH={33.86} prompt="Download on the" store="App Store" />
            <StoreBadge href={PLAY_STORE_URL} icon="/img/home/badge-google.svg" iconW={33.87} iconH={36.84} prompt="Get it on" store="Google Play" />
          </div>
        </div>
        {/* boxes' bottom row (board y 535) starts 130px under the buttons, whatever the phone width */}
        <Board height={770} style={{ marginTop: "calc(130px - 535px * var(--ms))" }}>
          <EndBoxes states={END_STATES_MOBILE} radius={14} />
        </Board>
      </InView>

      {/* ── Footer ── */}
      <footer className="mx-auto flex max-w-[560px] flex-col gap-10 p-5 pb-6">
        <div className="flex flex-col gap-16">
          <Link href="/" aria-label="Astrocade home" className="block h-10 w-[41.6px]">
            <img src="/img/home/footer-mark.svg" alt="Astrocade" className="size-full" />
          </Link>
          <nav className="flex flex-wrap gap-4 text-[13px] font-medium">
            {MOBILE_FOOTER.map((col) => (
              <div key={col[0][0]} className="flex w-[158px] flex-col gap-4">
                {col.map(([label, href]) => (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <p className="text-[10px] font-semibold leading-none tracking-[-0.025em]">Copyright ©2026</p>
      </footer>
    </div>
  );
}
