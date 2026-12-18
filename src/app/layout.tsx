import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { PageGuide } from "@/components/character/PageGuide";
import { SkipAnimationButton } from "@/components/home/SkipAnimationButton";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteContent } from "@/content/site";
import { loadInlineArt } from "@/lib/art";
import { CHARACTER_FILE } from "@/lib/character-ids";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// TODO: Set NEXT_PUBLIC_SITE_URL in production environment variables
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nodnul.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "./",
  },
  title: {
    default: siteContent.metadata.title,
    template: "%s | NodNul",
  },
  description: siteContent.metadata.description,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteContent.metadata.title,
    description: siteContent.metadata.description,
    siteName: siteContent.brand.name,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const characterSvg = loadInlineArt(CHARACTER_FILE, {
    className: "block h-full w-full overflow-visible",
  });

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary"
        >
          {siteContent.a11y.skipToContent}
        </a>
        <Suspense fallback={null}>
          <SkipAnimationButton />
        </Suspense>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <PageGuide characterSvg={characterSvg} />
        </Suspense>
        {/* TODO: Move Firebase config values to NEXT_PUBLIC_* env vars if desired */}
        <Script id="firebase-analytics" type="module" strategy="afterInteractive">
          {`
            import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
            import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";

            const firebaseConfig = {
              apiKey: "AIzaSyBY22vmS0hDF_SHVGF65Y6H_jxUiCOpk6c",
              authDomain: "nodnul.firebaseapp.com",
              projectId: "nodnul",
              storageBucket: "nodnul.firebasestorage.app",
              messagingSenderId: "659211723557",
              appId: "1:659211723557:web:0bb369fa64ffd02889b0cc",
              measurementId: "G-0QFK8RNEK1"
            };

            const app = initializeApp(firebaseConfig);
            getAnalytics(app);
          `}
        </Script>
      </body>
    </html>
  );
}
