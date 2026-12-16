import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThreeBackground from "@/components/ThreeBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lakshyfoundation.org"),
  alternates: {
    canonical: "https://lakshyfoundation.org",
  },
  title: {
    default: "Lakshya Foundation | Skill Development, Women Empowerment & Education",
    template: "%s | Lakshya Foundation",
  },
  description:
    "Lakshya Foundation empowers youth and women in Gujarat through GSDM-aligned vocational training, residential & non-residential skill development courses, and placement support (21,000+ students trained).",
  keywords: [
    "Lakshya Foundation",
    "Lakshya Foundation Ahmedabad",
    "GSDM Skill Development Gujarat",
    "Women Empowerment NGO Gujarat",
    "Vocational Training Nikol Ahmedabad",
    "Skill Development Courses Gujarat",
  ],
  openGraph: {
    type: "website",
    url: "https://lakshyfoundation.org",
    title: "Lakshya Foundation | Skill Development & Women Empowerment",
    description:
      "21,000+ students trained. Empowering youth and women with industry-aligned vocational training across Gujarat.",
    siteName: "Lakshya Foundation",
    images: [{ url: "/assets/logo/LAKSHYA LOGO copy.png" }],
  },
  icons: {
    icon: [
      {
        url: "/assets/logo/LAKSHYA LOGO copy.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/assets/logo/LAKSHYA LOGO.jpeg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/assets/logo/LAKSHYA LOGO copy.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Lakshya Foundation",
    alternateName: "Lakshy Foundation",
    url: "https://lakshyfoundation.org",
    logo: "https://lakshyfoundation.org/assets/logo/LAKSHYA%20LOGO%20copy.png",
    email: "lakshyafoundationinfo@gmail.com",
    telephone: "+91-9998100952",
    address: {
      "@type": "PostalAddress",
      streetAddress: "B 13, 14, 1st Floor, Sardar Patel Mall, Nr. Sardar Hospital, Nikol Gam Road, Nikol",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "382350",
      addressCountry: "IN",
    },
  };
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-white text-slate-700 transition-colors dark:bg-navy-900 dark:text-slate-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProvider>
          <ThreeBackground />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
