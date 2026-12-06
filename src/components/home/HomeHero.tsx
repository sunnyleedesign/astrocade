"use client";

import { useEffect, useRef } from "react";

/**
 * Homepage hero (references Hero_reference.mov + 706922fd-2.mp4)
 *  - an endless wall of game-video tiles, curved like the inside of a sphere:
 *    tiles tilt toward the viewer (and grow) the further they sit from the
 *    centre, which gives the skewed look
 *  - the wall drifts on its own; moving the cursor pans it to reveal more
 *  - scrolling flies the camera forward: tiles stream outward from the centre
 *    in every direction (growing as they go), opening an empty middle around the
 *    headline + body (which rise in on load); scrolling further sends them off-screen
 */

const GAMES = [
  "window-pane-ting", "runespell", "papercut-io", "odd-things", "tiny-planet-chopper",
  "zombie-miner", "one-little-push", "impact-pong", "pottery-master-3d", "drift-market",
  "horizen", "frozen-harbor", "daydream-arena",
];

// layout on the 1440 × 830 design frame
const TW = 168; // tile width  (9:16 phone ratio, like the game videos)
const TH = 298; // tile height
const PX = 268; // column pitch
const PY = 372; // row pitch
const NC = 7; // columns (wrap width = NC * PX)
const NR = 4; // rows (wrap height = NR * PY)
const WW = NC * PX;
const WH = NR * PY;
const DRIFT_X = -26; // px/s auto drift
const DRIFT_Y = -9;
const PERSPECTIVE = 1100;

const smooth = (t: number) => t * t * (3 - 2 * t);
const wrap = (v: number, size: number) => ((((v + size / 2) % size) + size) % size) - size / 2;

export default function HomeHero() {
  const section = useRef<HTMLElement>(null);
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current!;
    const fld = field.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tiles = [...fld.querySelectorAll<HTMLElement>("[data-tile]")];
    const base = tiles.map((t) => ({ x: Number(t.dataset.x), y: Number(t.dataset.y) }));
    const vids = tiles.map((t) => t.querySelector("video")!);

    let mx = 0, my = 0; // cursor target (-1..1)
    let cx = 0, cy = 0; // eased cursor
    let ox = 0, oy = 0; // drift offset
    let last = performance.now();
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / innerWidth) * 2 - 1;
      my = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener("pointermove", onMove, { passive: true });

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const rect = sec.getBoundingClientRect();
      const total = sec.offsetHeight - innerHeight; // scroll distance while pinned
      const p = Math.min(1, Math.max(0, -rect.top / total)); // 0 → 1
      const visible = rect.bottom > 0;

      if (visible) {
        // fit the 1440 × 830 design frame to cover the viewport
        // (on phones the tiles shrink so three columns show, like Figma "Mobile" hero)
        const s = innerWidth < 768 ? innerWidth / 590 : Math.max(innerWidth / 1440, innerHeight / 830);
        const hw = innerWidth / 2 / s; // half viewport, in design px
        const hh = innerHeight / 2 / s;

        if (!reduce) {
          ox += DRIFT_X * dt * (1 - p);
          oy += DRIFT_Y * dt * (1 - p);
          cx += (mx - cx) * 0.05;
          cy += (my - cy) * 0.05;
        }
        // cursor pans the wall: look toward where the pointer is
        const panX = -cx * 380 * (1 - p);
        const panY = -cy * 240 * (1 - p);
        // scroll: zoom the wall + push every tile radially out of a central oval
        //   phase 1 (p 0 → 0.5): open an empty oval, tiles frame the edges
        //   phase 2 (p 0.5 → 1): tiles fly off past the edges
        const open = smooth(Math.min(1, p / 0.5));
        const exit = Math.pow(Math.max(0, (p - 0.5) / 0.5), 1.6);
        const zoom = 1 + 0.08 * open + 0.8 * exit;
        // a small hole from the start keeps the headline readable
        const pushN = 0.16 + 0.3 * open + 1.6 * exit; // in viewport-normalised units
        const lift = 30 * open + 160 * exit; // tiles come toward the camera as they leave
        const fade = 1 - Math.max(0, (p - 0.72) / 0.28);

        tiles.forEach((t, i) => {
          let x = wrap(base[i].x + ox + panX, WW);
          let y = wrap(base[i].y + oy + panY, WH);
          // scroll: stream outward from the centre
          {
            const ux = x / hw, uy = y / hh;
            const len = Math.hypot(ux, uy) || 1e-3;
            x = (ux * zoom + (ux / len) * pushN) * hw;
            y = (uy * zoom + (uy / len) * pushN) * hh;
          }
          // concave wall: tilt + bring forward with distance from centre
          const nx = Math.max(-1.8, Math.min(1.8, x / hw));
          const ny = Math.max(-1.8, Math.min(1.8, y / hh));
          const z = Math.min(nx * nx + ny * ny, 3) * 85 + lift;
          const ry = -nx * 30;
          const rx = ny * 22;
          t.style.transform =
            `translate3d(${x * s - TW / 2}px, ${y * s - TH / 2}px, ${z * s}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${s})`;
          t.style.opacity = String(fade);
          const v = vids[i];
          if (p > 0.98) { if (!v.paused) v.pause(); } else if (v.paused) v.play().catch(() => {});
        });
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  const cells: { key: string; x: number; y: number; game: string }[] = [];
  for (let c = 0; c < NC; c++)
    for (let r = 0; r < NR; r++)
      cells.push({
        key: `${c}-${r}`,
        x: -WW / 2 + PX / 2 + c * PX,
        // alternate columns sit half a row lower, like the reference
        y: -WH / 2 + PY / 2 + r * PY + (c % 2 ? PY / 2 : 0),
        game: GAMES[(c * NR + r) % GAMES.length],
      });

  return (
    <section ref={section} className="relative h-[260svh] bg-dark-navy">
      <div className="sticky top-0 h-svh overflow-hidden" style={{ perspective: PERSPECTIVE }}>
        {/* curved video wall */}
        <div ref={field} aria-hidden className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: "preserve-3d" }}>
          {cells.map((cell) => (
            <div
              key={cell.key}
              data-tile
              data-x={cell.x}
              data-y={cell.y}
              className="absolute left-0 top-0 origin-center overflow-hidden rounded-[16px] bg-navy will-change-transform"
              style={{ width: TW, height: TH }}
            >
              <video
                src={`/video/games/${cell.game}.mp4`}
                poster={`/video/games/${cell.game}.jpg`}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                className="size-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* navy glow + copy (Figma Ellipse 1 + Content) */}
        <img
          src="/img/hero-glow.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 w-[1655px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60 load-fade"
        />
        <div
          className="absolute inset-x-0 top-1/2 mx-auto flex max-w-[1168px] -translate-y-1/2 flex-col items-center gap-8 px-5 text-center drop-shadow-[0_2px_18px_rgba(4,14,34,0.25)] lg:gap-10"
        >
          <div className="flex flex-col items-center gap-4">
            <p className="load-rise text-[18px] font-medium leading-[1.12] tracking-[-0.025em] lg:text-[20px]" style={{ ["--d" as string]: "0.15s" }}>
              About Astrocade
            </p>
            <h1 className="max-w-[335px] text-[56px] font-medium leading-[0.95] tracking-[-0.035em] sm:max-w-none lg:text-[80px]">
              <span className="load-rise block" style={{ ["--d" as string]: "0.25s" }}>Where the Internet</span>
              <span className="load-rise block" style={{ ["--d" as string]: "0.4s" }}>
                <span className="grad-text -mb-[0.2em] block pb-[0.2em]" style={{ backgroundImage: "linear-gradient(253.26deg, #c42fed 0.94%, #ff4288 98.94%)" }}>
                  comes to play.
                </span>
              </span>
            </h1>
          </div>
          <p className="load-rise max-w-[287px] text-[17px] leading-[1.55] text-white lg:max-w-[520px] lg:text-[18px]" style={{ ["--d" as string]: "0.6s" }}>
            Astrocade is where anyone can create, share, and play games and interactive content
          </p>
        </div>
      </div>
    </section>
  );
}
