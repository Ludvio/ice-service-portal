import type { Metadata } from "next";
import { Inter, Sora, Outfit, Roboto_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const mono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "ICE SERVICE | Klimatyzacja Bez Cwaniactwa",
  description: "Sąsiedzki Inżynier w Twoim Domu. 0% Zaliczki. 100% Rygoru. Skawina, Kraków i okolice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body
        className={`${inter.variable} ${sora.variable} ${outfit.variable} ${mono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
