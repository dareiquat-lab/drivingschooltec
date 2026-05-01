import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Driving School Tec | San Diego County Driving Lessons",
  description:
    "Professional driving lessons in San Diego County. Expert instruction for teens, adults, beginners, and nervous drivers. DMV test preparation, flexible scheduling, and high pass rates. Serving San Diego, Chula Vista, El Cajon, La Mesa, Santee, and all surrounding areas.",
  keywords:
    "driving school San Diego, driving lessons San Diego County, teen driver training, DMV test prep San Diego, adult driving lessons, beginner driving lessons, nervous driver instruction, Chula Vista driving school, El Cajon driving lessons",
  openGraph: {
    title: "Driving School Tec | San Diego County Driving Lessons",
    description:
      "Professional driving lessons in San Diego County. Expert instruction for teens, adults, beginners, and nervous drivers.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Driving School Tec | San Diego County Driving Lessons",
    description:
      "Professional driving lessons in San Diego County. Expert instruction for teens, adults, beginners, and nervous drivers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
