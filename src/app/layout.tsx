import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Epoxy Designs, LLC | Epoxy Flooring New England - Professional Floor Coatings",
    template: "%s | Epoxy Designs, LLC",
  },
  description:
    "Professional epoxy flooring contractor serving New England. Residential, commercial & industrial floor coatings 3x stronger than concrete. Get a free estimate today!",
  keywords: [
    "epoxy flooring New England",
    "epoxy floor coating",
    "epoxy flooring contractor",
    "resinous flooring systems",
    "metallic epoxy flooring",
    "flake epoxy flooring",
    "quartz epoxy flooring",
    "industrial epoxy flooring",
    "commercial epoxy flooring",
    "residential epoxy flooring",
    "concrete coating New England",
    "garage floor epoxy",
    "epoxy flooring Massachusetts",
    "epoxy flooring New Hampshire",
  ],
  metadataBase: new URL("https://epoxydesigns.net"),
  openGraph: {
    title: "Epoxy Designs, LLC | Epoxy Flooring New England",
    description:
      "Professional epoxy flooring contractor serving New England. Residential, commercial & industrial floor coatings.",
    url: "https://epoxydesigns.net",
    siteName: "Epoxy Designs",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${montserrat.variable} font-sans antialiased text-foreground`}
      >
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
