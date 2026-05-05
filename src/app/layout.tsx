import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Dubai Mall — Where the World Comes Together",
  description:
    "The world's largest shopping mall by total area. 105 million visitors annually, 1,200+ retail outlets, and 13 million sq ft of premium retail and entertainment space in the heart of Downtown Dubai.",
  keywords: [
    "Dubai Mall",
    "retail leasing",
    "luxury shopping",
    "Dubai retail",
    "Emaar Properties",
    "Fashion Avenue",
    "Dubai Aquarium",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "The Dubai Mall — Interactive Sales Deck",
    description: "Explore retail, luxury, dining, and event opportunities at the world's premier shopping destination.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
