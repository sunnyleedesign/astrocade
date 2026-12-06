import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Astrocade", template: "%s · Astrocade" },
  description: "Astrocade is where anyone can create, share, and play games and interactive content.",
  robots: { index: false }, // new site in progress — remove when it goes live
};

const scaleScript = `(function(){var d=document.documentElement;function u(){var w=d.clientWidth;d.style.setProperty('--vs',String(Math.min(w,1440)/1440));d.style.setProperty('--ms',String(Math.min(w,560)/375))}u();addEventListener('resize',u)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scaleScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
