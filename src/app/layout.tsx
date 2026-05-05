import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Mall of America — Interactive Sales Deck",
  description:
    "The nation's premier retail and entertainment destination. 500+ stores, 30M+ annual visitors, and 5.6M sq ft of retail and entertainment space in Bloomington, Minnesota.",
  keywords: [
    "Mall of America",
    "retail leasing",
    "Minnesota retail",
    "Nickelodeon Universe",
    "Bloomington",
    "Triple Five Group",
    "premium retail",
    "shopping center",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Mall of America — Interactive Sales Deck",
    description:
      "Explore retail, luxury, dining, and event opportunities at the nation's premier shopping destination.",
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
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
