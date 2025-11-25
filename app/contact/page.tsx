import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | MyApp",
  description: "Hubungi kami",
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Hubungi Kami</h1>
      
      <div className="prose prose-blue text-gray-600">
        <p className="mb-4">
          Halaman ini dirender di dalam <code>RootLayout</code> yang sama dengan halaman Home.
          Itulah sebabnya Anda tetap melihat Navbar dan Footer yang sama persis tanpa perlu
          mengimpornya ulang di sini.
        </p>
        <p>
          Next.js App Router memudahkan pengelolaan layout bersarang (nested layouts)
          dan layout global seperti ini.
        </p>
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <h3 className="font-semibold text-blue-800">Tips:</h3>
        <p className="text-blue-600 text-sm mt-1">
          Coba navigasi bolak-balik antara Home dan About. Perhatikan bahwa halaman tidak
          melakukan &quot;full refresh&quot;, melainkan transisi instan (SPA feel).
        </p>
      </div>
    </div>
  );
}
