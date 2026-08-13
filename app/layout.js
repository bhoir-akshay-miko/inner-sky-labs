import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import LeadModal from "@/components/LeadModal";
import SiteInteractions from "@/components/SiteInteractions";

// Defaults for whichever route doesn't set its own metadata; every page in
// app/ exports a complete metadata object of its own (title/description/
// openGraph), ported from that page's original <title>/<meta> tags.
export const metadata = {
  title: "Chidakashi — Neuro-symbolic foundation models for physical AI, by Miko",
  description:
    "Perception, action and safety models that let machines live safely among humans. 500K robots, 140 countries, every action verified before it moves.",
  icons: {
    icon: "https://cdn.shopify.com/s/files/1/0685/0383/0762/files/banner_logo_e469e380-868f-400a-88b7-c5b686e96620.png?v=1784020560",
    apple:
      "https://cdn.shopify.com/s/files/1/0685/0383/0762/files/banner_logo_e469e380-868f-400a-88b7-c5b686e96620.png?v=1784020560",
  },
  openGraph: {
    title: "Chidakashi — Neuro-symbolic foundation models for physical AI, by Miko",
    description:
      "Perception, action and safety models that let machines live safely among humans. 500K robots, 140 countries, every action verified before it moves.",
    type: "website",
  },
};

// theme-color/viewport moved out of `metadata` and into this separate export
// in modern Next.js - same <meta> output as the original static pages.
export const viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.shopify.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="bar" aria-hidden="true"></div>
        <Nav />
        {children}
        <CtaSection />
        <Footer />
        <LeadModal />
        <SiteInteractions />
      </body>
    </html>
  );
}
