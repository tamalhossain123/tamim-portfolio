import type { Metadata } from "next";
import { Caveat, Poppins } from "next/font/google";
import { getPortfolioData } from "@/lib/data";
import "@/styles/design-system.css";
import "@/styles/site.css";
import "@/styles/admin.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPortfolioData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(siteUrl),
    title: settings.seo_title,
    description: settings.seo_description,
    keywords: [
      "Tamim Hossain", "Graphic Designer", "UI/UX Designer", "Branding",
      "Social Media Design", "Poster Design", "App UI", "Website UI", "Dhaka",
    ],
    authors: [{ name: settings.name }],
    openGraph: {
      title: settings.seo_title,
      description: settings.seo_description,
      type: "website",
      images: settings.portrait_url ? [{ url: settings.portrait_url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seo_title,
      description: settings.seo_description,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
