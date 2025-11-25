export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section Sederhana */}
      <section className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Selamat Datang di <span className="text-blue-600">MyApp</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Ini adalah contoh aplikasi Next.js menggunakan App Router. 
          Perhatikan bahwa Navbar di atas dan Footer di bawah tetap konsisten.
        </p>
        <div className="mt-8">
          <a 
            href="/about" 
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition"
          >
            Lihat Halaman About
          </a>
        </div>
      </section>

      {/* Contoh Konten Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div key={item} className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">Fitur {item}</h3>
            <p className="text-gray-500">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore.
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
