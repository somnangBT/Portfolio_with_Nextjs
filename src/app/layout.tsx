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

const SITE_URL = "https://yorn-somnang.vercel.app";
const TITLE = "YORN Somnang — Full-Stack Developer in Phnom Penh, Cambodia";
const DESCRIPTION =
  "YORN Somnang (យ៉ន សំណាង) is a full-stack developer in Phnom Penh, Cambodia, building web and mobile apps with Next.js, React, Laravel and Flutter, including LuckShop with Bakong KHQR payments.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "YORN Somnang",
    "យ៉ន សំណាង",
    "somnangBT",
    "Full-Stack Developer Phnom Penh",
    "Software Developer Cambodia",
    "Next.js Developer",
    "Laravel Developer",
    "Flutter Developer",
    "Bakong KHQR",
  ],
  authors: [{ name: "YORN Somnang", url: SITE_URL }],
  creator: "YORN Somnang",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "profile",
    firstName: "Somnang",
    lastName: "YORN",
    username: "somnangBT",
    url: `${SITE_URL}/`,
    siteName: "YORN Somnang Portfolio",
    locale: "en_US",
    alternateLocale: ["km_KH"],
    images: [
      {
        url: "/images/yorn-somnang.webp",
        width: 1024,
        height: 1024,
        alt: "YORN Somnang — Full-Stack Developer in Phnom Penh, Cambodia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/yorn-somnang.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: ["en", "km"],
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "YORN Somnang",
      alternateName: ["យ៉ន សំណាង", "somnangBT"],
      givenName: "Somnang",
      familyName: "YORN",
      jobTitle: "Junior Full-Stack Developer",
      description: DESCRIPTION,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/yorn-somnang.webp`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Phnom Penh",
        addressCountry: "KH",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "BELTEI International University",
      },
      worksFor: {
        "@type": "Organization",
        name: "LuckShop",
        url: "https://luckshop-kh.vercel.app/",
      },
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Laravel",
        "Flutter",
        "PostgreSQL",
        "Bakong KHQR",
        "School Management Systems",
      ],
      sameAs: ["https://github.com/somnangBT"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "YORN Somnang Portfolio",
      inLanguage: ["en", "km"],
      about: { "@id": `${SITE_URL}/#person` },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
