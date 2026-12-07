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
  title: "Lakshya Foundation | Skill Development & Education",
  description:
    "Lakshya Foundation - Empowering youth through skill development, vocational training, and educational initiatives.",
  icons: {
    icon: "/assets/logo/LAKSHYA LOGO copy.png",
    apple: "/assets/logo/LAKSHYA LOGO copy.png",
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
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-white text-slate-700 transition-colors dark:bg-navy-900 dark:text-slate-200">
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
