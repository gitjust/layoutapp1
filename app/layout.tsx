import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Import komponen layout yang sudah kita buat
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aplikasi Next.js Layout Konsisten",
  description: "Contoh implementasi layout global dengan App Router",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      {/* flex-col dan min-h-screen penting agar Footer 
        selalu terdorong ke bawah jika konten sedikit 
      */}
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        
        {/* Navbar: Muncul di semua halaman */}
        <Navbar />
        
        {/* Main Content: Area dinamis yang berubah sesuai halaman (page.tsx) */}
        <main className="grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {children}
        </main>
        
        {/* Footer: Muncul di semua halaman */}
        <Footer />
        
      </body>
    </html>
  );
}
