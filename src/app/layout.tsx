import type { Metadata } from "next";
import { Caveat, Geist, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScrollProvider } from "@/components/scroll-provider";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import { GoogleAnalytics } from "@/components/google-analytics";
import { CONTACT, TAGLINE } from "@/constants";
import { ConnectivityWrapper } from "@/components/connectivity-wrapper";

const siteUrl = new URL("https://articulatex.in");
const siteTitle = "Public speaking & communication coaching in Mumbai | ArticulateX";
const siteDescription = "Live 1-on-1 communication and public speaking coaching for your real pitch, interview or presentation. Based in Mumbai, working worldwide. Start with a free demo class.";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const handwriting = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-hand" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "ArticulateX",
  title: { default: siteTitle, template: "%s | ArticulateX" },
  description: siteDescription,
  keywords: ["public speaking coaching", "executive presence", "communication training", "founder pitch coaching", "leadership communication", "Mumbai"],
  authors: [{ name: "ArticulateX" }],
  creator: "ArticulateX",
  publisher: "ArticulateX",
  alternates: { canonical: "/" },
  category: "Professional development",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: {
    icon: [{ url: "/icons/favicon.svg", type: "image/svg+xml" }, { url: "/icons/favicon.ico", sizes: "48x48" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/icons/site.webmanifest",
  openGraph: { type: "website", locale: "en_IN", url: "/", siteName: "ArticulateX", title: siteTitle, description: siteDescription },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": "https://articulatex.in/#organization", name: "ArticulateX", url: "https://articulatex.in", logo: "https://articulatex.in/icons/android-chrome-512x512.png", email: CONTACT.email, telephone: CONTACT.phones.map((phone) => phone.href.replace("tel:", "")), slogan: TAGLINE, description: siteDescription },
      { "@type": "WebSite", "@id": "https://articulatex.in/#website", url: "https://articulatex.in", name: "ArticulateX", publisher: { "@id": "https://articulatex.in/#organization" }, inLanguage: "en-IN" },
    ],
  };

  return (
    <html lang="en" className={cn(mono.variable, mono.className, "font-sans", geist.variable, handwriting.variable)} suppressHydrationWarning>
      <body className="antialiased transition-colors">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <ThemeProvider>
          <ConnectivityWrapper>
            <SmoothScrollProvider>
              {children}
            </SmoothScrollProvider>
            <Toaster 
              position="bottom-right" 
              toastOptions={{
                className: "rounded-[1.5rem] bg-[color:color-mix(in_srgb,var(--ink)_5%,transparent)] border border-[color:color-mix(in_srgb,var(--ink)_10%,transparent)] text-[var(--ink)] font-sans backdrop-blur-xl shadow-2xl",
                style: { WebkitBackdropFilter: "blur(20px) saturate(180%)", backdropFilter: "blur(20px) saturate(180%)" }
              }} 
            />
          </ConnectivityWrapper>
        </ThemeProvider>
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
