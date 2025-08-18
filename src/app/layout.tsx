import { Background } from "@/components/background";
import { Nav } from "@/components/nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { faqJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/json-ld";
import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  title: "IMPHNEN | Ingin Menjadi Programmer Handal Namun Enggan Ngoding",
  description:
    "Ingin Menjadi Programmer Handal Namun Enggan Ngoding adalah komunitas perkumpulan sepuh-sepuh yang pura-pura malas ngoding, padahal aslinya jago banget.",
  metadataBase: new URL("https://imphnen-lp.vercel.app"),
  authors: [{ name: "IMPHNEN Community" }],
  creator: "IMPHNEN Community",
  publisher: "IMPHNEN Community",
  keywords: [
    "IMPHNEN",
    "programmer Indonesia",
    "komunitas programming",
    "belajar coding",
    "programmer handal",
    "humor programming",
    "komunitas teknologi",
    "scroll fesnuk",
    "pemula programming",
    "malas ngoding",
    "tech community Indonesia",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://imphnen-lp.vercel.app",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://imphnen-lp.vercel.app",
    title: "IMPHNEN | Komunitas Programmer Yang Enggan Ngoding",
    description:
      "Bergabung dengan komunitas elit programmer yang senang scrolling Fesnuk daripada ngoding. Temukan keluarga baru yang suka menunda-nunda proyek!",
    siteName: "IMPHNEN Community",
    images: [
      {
        url: "https://imphnen-lp.vercel.app/banner.jpeg",
        width: 1400,
        height: 720,
        alt: "IMPHNEN Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IMPHNEN | Komunitas Programmer Yang Enggan Ngoding",
    description:
      "Bergabung dengan komunitas elit programmer yang senang scrolling Fesnuk daripada ngoding. Temukan keluarga baru yang suka menunda-nunda proyek!",
    images: ["https://imphnen-lp.vercel.app/banner.jpeg"],
    creator: "@imphnen",
  },
  verification: {
    google: "googleVerificationIdHere", // Replace with actual verification ID when available
  },
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${poppins.variable} antialiased`}
    >
      <head>
        <link rel="canonical" href="https://imphnen-lp.vercel.app" />
        <link rel="manifest" href="/manifest.json" />
        {/* Schema.org structured data for better SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd),
          }}
        />
      </head>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Nav />
          <Background />
          {children}
          {/* Import the client component for smooth scrolling */}
          <SmoothScroll />
        </ThemeProvider>
      </body>
    </html>
  );
}
