import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import PageLoader from "@/components/PageLoader";
import { profile } from "@/data/cv";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const description = `${profile.name}, ${profile.role} in ${profile.location}. Embedded systems, robotics, IoT and machine learning.`;

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description,
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description,
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <PageLoader />
        {/* Without JavaScript the loader could never lift, so hide it. */}
        <noscript>
          <style>{`.page-loader{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
