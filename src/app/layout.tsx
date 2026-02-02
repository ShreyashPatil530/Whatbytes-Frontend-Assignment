import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Whatbytes | Premium E-commerce",
  description: "Experience the best in electronics and fashion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-[#fafafa] text-gray-900 selection:bg-black selection:text-white antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <div className="bg-white border-b border-gray-100 shadow-sm mb-8">
              {/* Optional Hero or breadcrumb area could go here */}
            </div>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
