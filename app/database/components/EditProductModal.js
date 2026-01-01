"use client";

import { useState, useEffect } from "react";

export default function EditProductModal({ isOpen, onClose, product, onUpdate, isLoading }) {
  const [formData, setFormData] = useState({ id: null, nama: "", harga: "", stok: "" });

  useEffect(() => {
    if (product) {
      setFormData({
        id: product.id,
        nama: product.nama,
        harga: product.harga.toString(),
        stok: product.stok.toString(),
      });
    }
  }, [product]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({
      ...formData,
      harga: parseInt(formData.harga),
      stok: parseInt(formData.stok),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
      <div className="bg-[#1a1c1e] rounded-3xl p-8 w-full max-w-md border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white tracking-tight">Edit Detail Produk</h2>
          <button onClick={onClose} disabled={isLoading} className="text-white/30 hover:text-white transition-colors text-3xl font-light disabled:opacity-30">×</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-white/50 text-xs font-bold uppercase tracking-widest pl-1">Nama Produk</label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all disabled:opacity-50"
              required
              disabled={isLoading}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-white/50 text-xs font-bold uppercase tracking-widest pl-1">Harga (Rp)</label>
              <input
                type="number"
                value={formData.harga}
                onChange={(e) => setFormData({ ...formData, harga: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all disabled:opacity-50"
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/50 text-xs font-bold uppercase tracking-widest pl-1">Stok</label>
              <input
                type="number"
                value={formData.stok}
                onChange={(e) => setFormData({ ...formData, stok: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all disabled:opacity-50"
                required
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 py-4 text-white/50 hover:text-white hover:bg-white/5 rounded-2xl transition-all font-bold disabled:opacity-30"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-[2] py-4 bg-yellow-600 hover:bg-yellow-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-yellow-500/20 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Memperbarui...
                </>
              ) : (
                "Update Perubahan"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

