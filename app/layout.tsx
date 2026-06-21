import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/AppContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EcoTrack AI | Sustainable Carbon Tracking & AI Recommendations",
  description: "Calculate, track, and offset your carbon footprint using AI insights, daily eco missions, and gamified rewards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-gray-100">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
