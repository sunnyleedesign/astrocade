/* Content + small pieces shared by the desktop stage and the mobile layout. */

/* One blue → green sweep across the whole stats row (Figma "Stats"): each number
   gets its slice of it — #5578ff at the left edge of 15M+ to #2be1a2 at the right of 2M+. */
const slice = (from: string, to: string) => `linear-gradient(90deg, ${from} 0%, ${to} 100%)`;
/** left / top / w: placement on the desktop stage (Figma "Homepage") */
export const STATS = [
  { value: 15, suffix: "M+", label: "Monthly Players", grad: slice("#5578ff", "#4c8eeb"), left: 148, top: 906, w: 244 },
  { value: 350, suffix: "M+", label: "Plays Every Month", grad: slice("#45a0db", "#39bdc2"), left: 588, top: 910, w: 310 },
  { value: 2, suffix: "M+", label: "Creators", grad: slice("#32cfb2", "#2be1a2"), left: 1094, top: 906, w: 198 },
];

export const ANGELS = [
  ["Eric Schmidt", "Former CEO of Google"],
  ["Jerry Yang", "Co-founder of Yahoo"],
  ["John Riccitiello", "Former CEO of EA"],
  ["Martin Lau", "President of Tencent"],
  ["Forrest Li", "CEO of Sea"],
  ["Niccolo de Masi", "CEO of IonQ"],
  ["Mike Abbott", "Former VP of Eng at Twitter"],
  ["Silvio Savarese", "Chief Scientist Salesforce AI Research"],
];

export const FOOTER_COLS = [
  [["Our Story", "/our-story"], ["Careers", "/careers"]],
  [["Blog", "/blog"], ["Press", "/press"]],
  [["Privacy Policy", "/privacy"], ["Terms of Services", "/terms"]],
];

// TODO: replace with the real store listings once they're confirmed
export const APP_STORE_URL = "https://www.astrocade.com";
export const PLAY_STORE_URL = "https://www.astrocade.com";

/** App store download badge — outline style (Figma "Download - Component", dark). */
export function StoreBadge({ href, icon, iconW, iconH, prompt, store }: { href: string; icon: string; iconW: number; iconH: number; prompt: string; store: string }) {
  return (
    <a
      href={href}
      aria-label={`${prompt} ${store}`}
      className="flex items-center gap-[9.3px] rounded-[10.4px] border-[1.1px] border-white px-[13px] py-[9.3px] text-white transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-white/10"
    >
      <img src={icon} alt="" className="shrink-0" style={{ width: iconW, height: iconH }} />
      <span className="flex flex-col whitespace-nowrap font-medium">
        <span className="-mb-[4.5px] text-[13.5px] leading-[16px]">{prompt}</span>
        <span className="text-[28.6px] leading-[33.86px] tracking-[-0.07em]">{store}</span>
      </span>
    </a>
  );
}

export function Mask({ src, w, h, alt }: { src: string; w: number; h: number; alt: string }) {
  return (
    <span
      role="img"
      aria-label={alt}
      className="block shrink-0 bg-white"
      style={{ width: w, height: h, maskImage: `url(${src})`, maskSize: "100% 100%", WebkitMaskImage: `url(${src})`, WebkitMaskSize: "100% 100%" }}
    />
  );
}
