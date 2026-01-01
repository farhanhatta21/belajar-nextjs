"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "../context/UserContext";

export default function Dashboard() {
  const router = useRouter();
  const { user, loading, logout } = useUser();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-3xl overflow-hidden">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>👤</span>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Dashboard</h1>
                <p className="text-purple-300">Selamat datang kembali!</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="bg-red-500/80 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* User Info Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Informasi Akun</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-purple-300 font-medium w-24">ID:</span>
              <span className="text-white">{user?.id}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-purple-300 font-medium w-24">Nama:</span>
              <span className="text-white text-lg font-semibold">{user?.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-purple-300 font-medium w-24">Email:</span>
              <span className="text-white">{user?.email}</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-purple-300 hover:text-purple-200 font-semibold"
          >
            ← Kembali ke Home
          </Link>
        </div>
      </div>
    </div>
  );
}
