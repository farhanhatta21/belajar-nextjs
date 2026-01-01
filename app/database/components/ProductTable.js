"use client";

export default function ProductTable({ products, loading, onEdit, onDelete, isDeleting }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 text-white/70 uppercase text-xs tracking-wider">
              <th className="px-6 py-4 font-semibold">Nama Produk</th>
              <th className="px-6 py-4 font-semibold text-right">Harga</th>
              <th className="px-6 py-4 font-semibold text-center">Stok</th>
              <th className="px-6 py-4 font-semibold text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-white/50">
                  <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin w-8 h-8 border-4 border-emerald-400 border-t-transparent rounded-full"></div>
                    <span>Memuat data...</span>
                  </div>
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-white/40 italic">
                  Belum ada produk dalam database
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-bold text-white tracking-wide">{product.nama}</td>
                  <td className="px-6 py-4 text-emerald-400 font-mono text-right font-bold">
                    Rp {product.harga?.toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                      product.stok > 10 ? "bg-green-500/20 text-green-300" : "bg-yellow-500/20 text-yellow-300"
                    }`}>
                      {product.stok} unit
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => onEdit(product)}
                        className="p-2.5 bg-yellow-500/10 hover:bg-yellow-500 text-yellow-400 hover:text-gray-900 rounded-xl transition-all active:scale-90 disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Edit Produk"
                        disabled={isDeleting}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => onDelete(product.id)}
                        className="p-2.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl transition-all active:scale-90 disabled:opacity-50 disabled:cursor-wait"
                        title="Hapus Produk"
                        disabled={isDeleting === product.id}
                      >
                        {isDeleting === product.id ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

