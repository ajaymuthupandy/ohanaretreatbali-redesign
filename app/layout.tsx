import type { Metadata, Viewport } from "next";
import { Sorts_Mill_Goudy } from "next/font/google";
import "./globals.css";

const goudy = Sorts_Mill_Goudy({
  variable: "--font-goudy",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ohana Retreat Bali | Apartments Near the Beach in Canggu",
  description:
    "Eight boutique rooms and apartments 800 m from Pererenan Beach, Canggu. Rooftop sunset bar, pool and shared kitchen.",
  icons: { icon: "/img/ohana-lotus.png" },
};

export const viewport: Viewport = { themeColor: "#f8f4ec" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={goudy.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
