import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});


const SITE_URL = "https://yourname.design";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Oktavia Isnania — Product Designer",
    template: "%s — Oktavia Isnania",
  },
  description:
    "Oktavia Isnania is a product designer crafting digital products people actually enjoy using. Specializing in design systems, UX research, and end-to-end product design.",
  keywords: [
    "product designer",
    "UX designer",
    "UI designer",
    "design systems",
    "portfolio",
  ],
  authors: [{ name: "Oktavia Isnania" }],
  openGraph: {
    title: "Oktavia Isnania — Product Designer",
    description:
      "Designing digital products people actually enjoy using.",
    url: SITE_URL,
    siteName: "Oktavia Isnania",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oktavia Isnania — Product Designer",
    description:
      "Designing digital products people actually enjoy using.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
