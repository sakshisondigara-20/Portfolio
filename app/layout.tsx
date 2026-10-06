import type { Metadata } from "next";
import { Geist_Mono, Montserrat } from "next/font/google";
import { activeProfile } from "./content";
import CursorEffects from "./cursor-effects";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: activeProfile.metadata.title,
  description: activeProfile.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CursorEffects />
        {children}
      </body>
    </html>
  );
}
