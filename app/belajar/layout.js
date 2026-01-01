// Layout khusus untuk folder /belajar
// INI AKAN OVERRIDE layout utama!

export default function BelajarLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-pink-900">
      {/* Banner khusus halaman belajar */}
      <div className="bg-yellow-500 text-black text-center py-2 font-bold">
        📚 Mode Belajar - Tanpa Footer!
      </div>
      
      {/* Content tanpa footer */}
      <div className="p-8">
        {children}
      </div>
      
      {/* TIDAK ADA FOOTER di sini! */}
    </div>
  );
}
