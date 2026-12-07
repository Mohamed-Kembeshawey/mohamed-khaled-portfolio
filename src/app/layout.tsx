import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Starfield } from "@/components/Starfield";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Mohamed Khaled — Senior Mobile Engineer",
    template: "%s · Mohamed Khaled",
  },
  description:
    "Senior Mobile Engineer specializing in Flutter, GIS/maps, offline-first apps, and production iOS/Android releases. Based in Riyadh. Open to KSA, GCC, Europe, and remote.",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Mohamed Khaled — Senior Mobile Engineer",
    description:
      "Flutter · ArcGIS/GIS · Offline-first · App Store & Google Play releases",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0c1116",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-[var(--bg)] text-[var(--ink)]">
        <Starfield />
        <SiteHeader />
        <main className="relative z-0 flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
