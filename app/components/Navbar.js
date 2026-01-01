"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useUser } from "../context/UserContext";

export default function Navbar() {
  const pathname = usePathname();
  const { user, loading, logout } = useUser();


  const links = [
    { href: "/", label: "🏠 Home" },
    { href: "/about", label: "👤 About" },
    { href: "/counter", label: "🔢 Counter" },
    { href: "/api-demo", label: "🌐 API" },
    { href: "/blog", label: "📝 Blog" },
    { href: "/database", label: "🗄️ DB" },
    { href: "/belajar", label: "📚 Belajar" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-white hover:text-purple-400 transition-colors">
            ⚡ NextJS Tutorial
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg transition-all ${
                  pathname === link.href
                    ? "bg-purple-600 text-white"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Section */}
            {!loading && (
              <div className="ml-4 flex items-center gap-2">
                {user ? (
                  <>
                    {/* Dashboard Link with Avatar */}
                    <Link
                      href="/dashboard"
                      className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                        pathname === "/dashboard"
                          ? "bg-purple-600 text-white"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                      ) : (
                        <span>👤</span>
                      )}
                      {user.name}
                    </Link>
                    {/* Logout Button */}
                    <button
                      onClick={logout}
                      className="px-4 py-2 bg-red-500/80 hover:bg-red-600 text-white rounded-lg transition-all"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    {/* Login Link */}
                    <Link
                      href="/login"
                      className={`px-4 py-2 rounded-lg transition-all ${
                        pathname === "/login"
                          ? "bg-blue-600 text-white"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      🔐 Login
                    </Link>
                    {/* Register Link */}
                    <Link
                      href="/register"
                      className={`px-4 py-2 rounded-lg transition-all ${
                        pathname === "/register"
                          ? "bg-purple-600 text-white"
                          : "bg-purple-500/80 hover:bg-purple-600 text-white"
                      }`}
                    >
                      ✨ Register
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

