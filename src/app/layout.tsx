import type { Metadata, Viewport } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { MotionFX } from "@/components/MotionFX";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Newsletter display face — the exact serif the organizer's PDF embeds
// (DMSerifDisplay-Regular/Italic, navy headings). Self-hosted at build.
const dmSerif = DM_Serif_Display({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ddr-2027.vercel.app"),
  title: {
    default: "DD Robocon 2027 — India's national robotics championship",
    template: "%s — DD Robocon 2027",
  },
  description:
    "DD Robocon 2027 is India's national robotics championship. The winner represents India at ABU Robocon 2027 — 'The Pursuit of Mustika Nusantara', Solo, Indonesia, 29 August 2027.",
  keywords: [
    "DD Robocon",
    "DD Robocon 2027",
    "ABU Robocon 2027",
    "Robocon India",
    "robotics championship India",
    "Mustika Nusantara",
  ],
  openGraph: {
    title: "DD Robocon 2027 — India's national robotics championship",
    description:
      "One team earns the right to represent India at ABU Robocon 2027 — The Pursuit of Mustika Nusantara, Solo, Indonesia.",
    type: "website",
    locale: "en_IN",
    siteName: "DD Robocon 2027",
  },
  twitter: {
    card: "summary_large_image",
    title: "DD Robocon 2027",
    description:
      "India's national robotics championship — the road to ABU Robocon 2027, Solo, Indonesia.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfbfd",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSerif.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className="min-h-full flex flex-col">
        <MotionFX />
        {children}
      </body>
    </html>
  );
}
