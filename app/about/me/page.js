export default function AboutMe() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-black p-8">
      {/* Breadcrumb Navigation */}
      <nav className="flex gap-2 text-white/60 mb-8">
        <a href="/" className="hover:text-white transition-colors">Home</a>
        <span>/</span>
        <a href="/about" className="hover:text-white transition-colors">About</a>
        <span>/</span>
        <span className="text-emerald-400">Me</span>
      </nav>

      {/* Content */}
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-4">
          👋 About Me
        </h1>
        
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <p className="text-white/80 leading-relaxed mb-4">
            Ini adalah halaman <strong className="text-emerald-400">/about/me</strong>
          </p>
          
          <div className="bg-black/30 rounded-lg p-4 font-mono text-sm">
            <p className="text-emerald-400">📁 Struktur folder:</p>
            <pre className="text-white/70 mt-2">
{`app/
├── about/
│   ├── page.js      → /about
│   └── me/
│       └── page.js  → /about/me  ← Kamu di sini!`}
            </pre>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-4 mt-6">
          <a 
            href="/about"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
          >
            ← Back to About
          </a>
          <a 
            href="/"
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
          >
            🏠 Home
          </a>
        </div>
      </div>
    </div>
  );
}


