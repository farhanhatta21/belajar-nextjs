"use client"; // ⚠️ WAJIB untuk component yang pakai useState!

import { useState } from "react";

export default function Counter() {
  // useState: [nilai, fungsiUntukUbahNilai] = useState(nilaiAwal)
  const [hitung, setHitung] = useState(1);
  const [nama, setNama] = useState("");

  // Functions untuk handle actions
  const tambah = () => setHitung(hitung + 1);
  const kurang = () => setHitung(hitung - 1);
  const reset = () => setHitung(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-8">
      {/* Navigation */}
      <nav className="mb-8">
        <a href="/" className="text-white/60 hover:text-white transition-colors">
          ← Back to Home
        </a>
      </nav>

      <div className="max-w-md mx-auto space-y-8">
        {/* Counter Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <h1 className="text-2xl font-bold text-white text-center mb-6">
            🔢 Counter dengan useState
          </h1>

          {/* Display Count */}
          <div className="text-8xl font-bold text-center text-white mb-8">
            {hitung}
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4">
            <button
              onClick={kurang}
              className="w-16 h-16 text-2xl bg-red-500 hover:bg-red-400 text-white rounded-full transition-all hover:scale-110 active:scale-95"
            >
              -
            </button>
            <button
              onClick={reset}
              className="w-16 h-16 text-sm bg-gray-500 hover:bg-gray-400 text-white rounded-full transition-all hover:scale-110 active:scale-95"
            >
              Reset
            </button>
            <button
              onClick={tambah}
              className="w-16 h-16 text-2xl bg-green-500 hover:bg-green-400 text-white rounded-full transition-all hover:scale-110 active:scale-95"
            >
              +
            </button>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4">
            ✏️ Input dengan useState
          </h2>

          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Ketik nama kamu..."
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          {nama && (
            <p className="mt-4 text-xl text-white">
              Halo, <span className="text-purple-300 font-bold">{nama}</span>! 👋
            </p>
          )}
        </div>

        {/* Code Explanation */}
        <div className="bg-black/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-yellow-400 mb-3">💡 Penjelasan Code:</h3>
          <pre className="text-sm text-white/80 overflow-x-auto">
{`// 1. Import useState
import { useState } from "react";

// 2. Buat state
const [count, setCount] = useState(0);
//    ↑       ↑              ↑
//  nilai  setter       nilai awal

// 3. Ubah state
setCount(count + 1);  // tambah
setCount(0);          // reset`}
          </pre>
        </div>
      </div>
    </div>
  );
}
