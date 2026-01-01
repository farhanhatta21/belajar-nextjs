"use client";

import { useState, useEffect } from "react";

export default function ApiDemo() {
  // State untuk menyimpan data dari API
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect: Jalankan kode saat component pertama kali muncul
  useEffect(() => {
    // Fungsi untuk fetch data
    const fetchUsers = async () => {
      try {
        setLoading(true);
        
        // Fetch dari API publik (JSONPlaceholder)
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        
        if (!response.ok) {
          throw new Error("Gagal mengambil data");
        }
        
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // ← [] artinya hanya jalankan SEKALI saat component mount

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">
          🌐 useEffect - Fetch Data dari API
        </h1>
        <p className="text-white/60 mb-8">
          Data diambil dari jsonplaceholder.typicode.com/users
        </p>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full"></div>
            <span className="ml-4 text-white text-xl">Loading...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-xl p-6 text-red-300">
            ❌ Error: {error}
          </div>
        )}

        {/* Data Display */}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 gap-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-cyan-400/50 transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{user.name}</h3>
                    <p className="text-cyan-300 text-sm">@{user.username}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-white/70">
                    📧 {user.email}
                  </p>
                  <p className="text-white/70">
                    🏢 {user.company.name}
                  </p>
                  <p className="text-white/70">
                    🌐 {user.website}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Code Explanation */}
        <div className="mt-8 bg-black/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-yellow-400 mb-3">💡 Penjelasan useEffect:</h3>
          <pre className="text-sm text-white/80 overflow-x-auto">
{`useEffect(() => {
  // Kode yang dijalankan
  fetchData();
}, []);  
   ↑
   Dependency Array:
   [] kosong = jalankan SEKALI saat mount
   [count] = jalankan setiap count berubah
   tanpa [] = jalankan SETIAP render`}
          </pre>
        </div>
      </div>
    </div>
  );
}
