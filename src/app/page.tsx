import Link from "next/link";
import Nav from "@/components/Nav";
import Stage from "@/components/Stage";
import InView from "@/components/InView";
import HomeHero from "@/components/home/HomeHero";
import Swoosh from "@/components/home/Swoosh";
import StoryLines from "@/components/home/StoryLines";
import { EndBoxes, Founders, StatTicker, StoryGrid, WhyCopy, WhyVisual } from "@/components/home/parts";
import MobileHome from "@/components/home/MobileHome";
import { ANGELS, APP_STORE_URL, STATS, FOOTER_COLS, Mask, PLAY_STORE_URL, StoreBadge } from "@/components/home/shared";

/** Figma "Homepage" y-coordinates minus the 830px hero (rendered separately above). */
const Y = (v: number) => v - 830;
const d = (s: number, extra: Record<string, string> = {}) => ({ ["--d" as string]: `${s}s`, ...extra });

export default function Home() {
  return (
    <main>
      <Nav />
      <HomeHero />
      <MobileHome />

      <Stage height={6260 - 830} className="max-lg:hidden">
        {/* ── Stats: numbers tick up as their gradient sweeps in; stars pop in one by one ── */}
        <InView className="absolute inset-x-0 top-0 h-[700px]" threshold={0.2}>
          <img src="/img/home/star-tr.webp" alt="" className="a-pop absolute max-w-none" style={{ left: 1190.5, top: Y(542), width: 376.5, height: 358.5, ...d(0.2) }} />
          <img src="/img/home/star-bl.webp" alt="" className="a-pop absolute max-w-none" style={{ left: -16.1, top: Y(1020.5), width: 220.5, height: 243, ...d(0.6) }} />
        </InView>
        {STATS.map((s, i) => (
          <InView key={s.label} className="absolute flex flex-col items-center gap-6 text-center font-medium" style={{ left: s.left, top: Y(s.top), width: s.w }} threshold={0.6}>
            <StatTicker value={s.value} suffix={s.suffix} grad={s.grad} delay={i * 150} className="-mb-2 w-full pb-2 text-[96px] leading-[0.95] tracking-[-0.06em]" />
            <p className="a-up w-full text-[32px] leading-[1.12] tracking-[-0.025em] text-white" style={d(0.1 + i * 0.15, { "--y": "20px" })}>
              {s.label}
            </p>
          </InView>
        ))}

        {/* stat dividers */}
        <InView className="absolute inset-x-0 h-[151px]" style={{ top: Y(910) }} threshold={0.6}>
          <div className="a-fade absolute left-[490px] top-0 h-[151px] w-px bg-white/20" style={d(0.3)} />
          <div className="a-fade absolute left-[996px] top-0 h-[151px] w-px bg-white/20" style={d(0.45)} />
        </InView>

        {/* ── swoosh behind Investors / Angels: draws in and out on repeat ── */}
        <InView className="pointer-events-none absolute flex items-center justify-center" style={{ left: 324, top: Y(1469.9), width: 2754.5, height: 462.3 }} threshold={0.3}>
          <Swoosh name="stats" className="max-w-none shrink-0" style={{ width: 2741.57, height: 318.85, rotate: "-3.01deg", scale: "-1 1", ["--cycle" as string]: "4.5s" }} />
        </InView>

        {/* ── Investors ── */}
        <InView className="absolute left-[207px] flex w-[1027px] flex-col items-center gap-10" style={{ top: Y(1285) }}>
          <p className="a-up text-[48px] font-medium leading-none tracking-[-0.06em]">Investors</p>
          <div className="a-up flex w-[793px] flex-wrap items-center justify-center gap-x-20 gap-y-10 opacity-80" style={d(0.15, { "--y": "20px" })}>
            <img src="/img/home/sequoia.png" alt="Sequoia" className="h-[23.2px] w-[175.7px]" />
            <Mask src="/img/home/peakxv-mask.png" w={138.3} h={48} alt="Peak XV" />
            <img src="/img/home/sea.png" alt="Sea" className="h-12 w-[121.3px]" />
            <img src="/img/home/google.png" alt="Google" className="h-[35.4px] w-[107.2px]" />
            <Mask src="/img/home/g-mask.png" w={63.8} h={42} alt="Google AI Futures Fund" />
            <img src="/img/home/nvidia.png" alt="NVIDIA" className="h-[29px] w-[156px]" />
            <img src="/img/home/conviction.png" alt="Conviction" className="h-[31.3px] w-[160.7px]" />
          </div>
        </InView>

        {/* ── Angels ── */}
        <InView className="absolute left-8 flex w-[1376px] flex-col items-center gap-10 text-center" style={{ top: Y(1691) }}>
          <p className="a-up text-[48px] font-medium leading-none tracking-[-0.06em]">Angels</p>
          <div className="grid w-[1142px] grid-cols-4 gap-x-2 gap-y-9">
            {ANGELS.map(([name, title], i) => (
              <div key={name} className="a-up flex flex-col gap-1.5" style={d(i * 0.05, { "--y": "20px" })}>
                <p className="text-[24px] font-semibold leading-none">{name}</p>
                <p className="whitespace-nowrap text-[16px] leading-[1.7] text-cloud">{title}</p>
              </div>
            ))}
          </div>
        </InView>

        <InView className="absolute left-[390px] w-[660px]" style={{ top: Y(2123) }} threshold={0.5}>
          <p className="a-up text-center text-[48px] font-medium leading-none tracking-[-0.06em]">…and the people who built the Internet’s biggest platforms</p>
        </InView>

        {/* ── Our Story: outline ripples in once and stays; the 3 boxes keep moving ── */}
        <InView className="absolute left-0 h-[810px] w-[1440px] bg-navy shadow-[0_0_0_100vmax_var(--color-navy)] [clip-path:inset(0_-100vmax)]" style={{ top: Y(2406) }} threshold={0.25}>
          <div className="absolute flex items-center justify-center" style={{ left: -82.9, top: -161, width: 1810.8, height: 1622.7 }}>
            <StoryLines className="h-[1629.7px] w-[1408.4px] max-w-none shrink-0 rotate-[-81.95deg]" />
          </div>
          <StoryGrid />
          <img src="/img/home/story-shadow.svg" alt="" aria-hidden className="pointer-events-none absolute max-w-none" style={{ left: 6, top: -109, width: 874, height: 726 }} />
          <div className="absolute left-24 top-[120px] flex w-[678px] flex-col gap-10">
            <div className="flex flex-col gap-4">
              <p className="a-up text-[20px] font-medium leading-[1.12] tracking-[-0.025em] text-neon">Our Story</p>
              <h2 className="a-up text-[48px] font-medium leading-none tracking-[-0.06em]" style={d(0.1)}>
                We’re on a mission to
                <br />
                share fun with the world
              </h2>
            </div>
            <p className="a-up w-[465px] text-[18px] leading-[1.55] text-white" style={d(0.2)}>
              Astrocade is where anyone can create, share, and play games and interactive content.
            </p>
          </div>
        </InView>

        {/* ── Why now / What we are / Why we win: copy and phone run on separate loops ── */}
        <div className="absolute left-0 h-[1197px] w-[1440px] [clip-path:inset(0_-100vmax)]" style={{ top: Y(3248) }}>
          <WhyVisual />
          <WhyCopy className="absolute left-24 top-[234px] w-[562px]" />
        </div>

        {/* ── Meet the founders ── */}
        <InView className="absolute left-0 w-[1440px]" style={{ top: Y(4445) }} threshold={0.15}>
          <h2 className="a-up text-center text-[32px] font-medium leading-[1.12] tracking-[-0.025em]">Meet the founders</h2>
          <div className="absolute left-24 top-[85px]">
            <Founders />
          </div>
        </InView>

        {/* ── End module: boxes grow and shrink on repeat ── */}
        <InView className="absolute left-0 h-[810px] w-[1440px] bg-navy shadow-[0_0_0_100vmax_var(--color-navy)] [clip-path:inset(0_-100vmax)]" style={{ top: Y(5167) }} threshold={0.2}>
          <EndBoxes />
          <h2 className="a-up absolute left-24 top-[104px] w-[625px] text-[80px] font-medium leading-[0.95] tracking-[-0.035em]">
            Play <span className="text-neon">Astrocade</span>
            <br />
            today
          </h2>
          <div className="a-up absolute left-24 top-[336px] flex items-center gap-4" style={d(0.15)}>
            <StoreBadge href={APP_STORE_URL} icon="/img/home/badge-apple.svg" iconW={27.9} iconH={33.86} prompt="Download on the" store="App Store" />
            <StoreBadge href={PLAY_STORE_URL} icon="/img/home/badge-google.svg" iconW={33.87} iconH={36.84} prompt="Get it on" store="Google Play" />
          </div>
        </InView>

        {/* ── Footer ── */}
        <footer className="absolute left-0 h-[283px] w-[1440px]" style={{ top: Y(5977) }}>
          <Link href="/" aria-label="Astrocade home" className="absolute left-24 top-10 block h-12 w-[50px] transition-opacity hover:opacity-80">
            <img src="/img/home/footer-mark.svg" alt="Astrocade" className="size-full" />
          </Link>
          <nav className="absolute left-[730px] top-12 flex gap-5 text-[13px] font-medium">
            {FOOTER_COLS.map((col) => (
              <div key={col[0][0]} className="flex w-[213px] flex-col gap-4">
                {col.map(([label, href]) => (
                  <a key={label} href={href} className="transition-opacity hover:opacity-60">
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
          <p className="absolute bottom-6 right-[31px] text-[10px] font-semibold leading-none tracking-[-0.025em]">Copyright ©2026</p>
        </footer>
      </Stage>
    </main>
  );
}
