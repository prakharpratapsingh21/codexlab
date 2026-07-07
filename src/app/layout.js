import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: {
    default: siteConfig.seoDefaults.title,
    template: `%s | ${siteConfig.companyName}`,
  },
  description: siteConfig.seoDefaults.description,
  metadataBase: new URL(siteConfig.seoDefaults.url),
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: siteConfig.seoDefaults.title,
    description: siteConfig.seoDefaults.description,
    url: siteConfig.seoDefaults.url,
    siteName: siteConfig.companyName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seoDefaults.title,
    description: siteConfig.seoDefaults.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dark-bg text-gray-100 font-sans selection:bg-primary selection:text-white">
        <SmoothScroll>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
