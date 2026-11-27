import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "600", "800"] });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", weight: ["500", "700"] });

export const metadata: Metadata = {
  title: "InternCheck – Internship Verification Platform",
  description: "Score an internship offer against public warning signs. An independent student project, not affiliated with AICTE.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
