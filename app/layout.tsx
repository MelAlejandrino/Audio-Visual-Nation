import type { Metadata, Viewport } from "next";
import { Anton, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Cursor } from "@/components/Cursor";
import { Loader } from "@/components/Loader";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// 400 only, normal + italic. Never apply a weight utility to this face.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

/**
 * The scream. Anton ships 400 only — a weight utility on it synthesises bold and
 * destroys the condensed stroke, same rule as the serif.
 * ponytail: if this reads too blunt, Bebas_Neue is a drop-in swap here — nothing
 * downstream references the family, only `--font-anton` via `--font-condensed`.
 */
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://audiovisualnation.com"),
  title: {
    default: "Audio Visual Nation — AV Staffing and Technical Event Crews",
    template: "%s — Audio Visual Nation",
  },
  description:
    "Expertly trained AV crews for live events nationwide: audio engineers, video and LED technicians, lighting designers, camera operators, stagehands and technical direction.",
  keywords: [
    "AV staffing",
    "audio visual staffing",
    "event AV technicians",
    "audio visual crews",
    "event production staffing",
    "live event technicians",
    "lighting technicians",
    "LED wall technicians",
    "stagehands",
    "technical event support",
  ],
  openGraph: {
    title: "Audio Visual Nation — AV Staffing and Technical Event Crews",
    description:
      "Technical crews for events that cannot miss. Audio, video, lighting, LED, stage and technical direction — nationwide.",
    type: "website",
  },
};

/* Tells the browser to render its own furniture — scrollbars, focus rings on
   native controls, form widgets — dark. Without it they arrive light on a black
   page. */
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#08080a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${anton.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Above the nav, the grain and everything else — it is the curtain, so
            nothing gets to sit in front of it. Runs on every visit by design. */}
        <Loader />
        <SmoothScroll>{children}</SmoothScroll>
        {/* Outside SmoothScroll, deliberately: the blob is positioned in pure
            viewport coordinates, and Lenis lerps at 0.11 — anything that reads
            scroll here would trail the pointer. */}
        <Cursor />
        {/* The page's only grain layer. Fixed, so it does not scroll with
            content and does not multiply per scene. See .grain in globals.css:
            it is banding control for the blooms, not a texture effect. */}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
