import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Kantumruy_Pro } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const kantumruy = Kantumruy_Pro({
  variable: "--font-khmer",
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yorn-somnang.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: "YORN Somnang — Software Engineer & Full-Stack Developer",
  description:
    "Full-Stack Software Engineering portfolio of Yorn Somnang (somnangBT) in Phnom Penh, Cambodia. Specializing in Next.js, React, Kotlin Multiplatform, Flutter, Java Spring Boot, C# (ASP.NET), Laravel APIs, JWT security, and NBC Bakong / ABA KHQR FinTech integrations.",
  keywords: [
    "Yorn Somnang",
    "somnangBT",
    "Software Engineer Cambodia",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "Kotlin Multiplatform",
    "Flutter",
    "Java Spring Boot",
    "C# ASP.NET",
    "Laravel",
    "JWT Authentication",
    "Bakong KHQR",
    "ABA KHQR",
  ],
  openGraph: {
    title: "YORN Somnang — Software Engineer & Full-Stack Developer",
    description:
      "Building scalable Next.js web platforms, Kotlin Multiplatform & Flutter apps, Java Spring Boot / C# ASP.NET / Laravel APIs with JWT, and KHQR FinTech integrations.",
    type: "website",
    url: "https://yorn-somnang.vercel.app/",
    siteName: "YORN Somnang Portfolio",
    images: [
      {
        url: "/images/yorn-somnang.webp",
        width: 1024,
        height: 1024,
        alt: "YORN Somnang — Software Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YORN Somnang — Software Engineer & Full-Stack Developer",
    description:
      "Building scalable Next.js web platforms, Kotlin Multiplatform & Flutter apps, Java Spring Boot / C# ASP.NET / Laravel APIs with JWT, and KHQR FinTech integrations.",
    images: ["/images/yorn-somnang.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${kantumruy.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FBFBFA] text-[#1E1E1E] antialiased selection:bg-cyan-500/20 selection:text-zinc-900">
        {children}
      </body>
    </html>
  );
}
