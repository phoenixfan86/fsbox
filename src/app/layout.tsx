import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono, Nunito, Oswald } from "next/font/google";
import "./globals.css";
import HeaderWrapper from "@/components/HeaderWrapper";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import About from "@/components/About";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito-sans",
  subsets: ["cyrillic"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald-sans",
  subsets: ["cyrillic"],
  display: "swap",
});



export const metadata: Metadata = {
  title: "FSbox - скачати безкоштовно моди для Майнкрафт та для інших ігор",
  description: "Cкачати моди для Майнкрафт, скачати моди для Stardew Valley, скачати моди для Terraria та інших ігор. Безплатно, швидко, без реєстрації.",
  icons: {
    icon: "/favicon.ico"
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="uk">
      <head>
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="google-adsense-account" content="ca-pub-3206431138257963" />
        <meta name="wot-verification" content="d2d35e775075c47a76b6" />
        <meta name="blogarama-site-verification" content="blogarama-f65351db-200a-469d-9878-a863412f08d2" />
        <meta name="p:domain_verify" content="fd640d88647c4424e66c2394a4fce868" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="FSBox RSS Feed"
          href="/rss.xml"
        />
        <link
          rel="preconnect"
          href="https://images.weserv.nl"
        />
        <link
          rel="dns-prefetch"
          href="https://images.weserv.nl"
        />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3225881199838520"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script
          src="https://analytics.ahrefs.com/analytics.js" data-key="vP4pGDp8OZm8gnXTfwI4XA"
          async />
        {/* ADS */}

      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} ${oswald.variable} antialiased`}
      >
        <div className="wrapper">
          <HeaderWrapper />
          <div className="md:flex">
            {children}
            <Sidebar />
            <Analytics />
          </div>
          <About />
          <Footer />
        </div>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-NP9SJ9M1Y9"
          strategy="afterInteractive"
        />
        <Script strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){
            dataLayer.push(arguments)
          }
          gtag('js', new Date());

          gtag('config', 'G-NP9SJ9M1Y9');`}
        </Script>
        {/* ADS */}
        <Script
          data-cfasync="false"
          src="https://bauval.org/14/67740872443f8bcd5374655f6587994d">
        </Script>
      </body>
    </html>
  );
}
