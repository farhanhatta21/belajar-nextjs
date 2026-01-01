export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6">
        <a href="/" className="text-2xl font-bold text-white hover:text-purple-400 transition-colors">
          🏠 Home
        </a>
        <span className="text-white/60">Belajar Next.js</span>
      </nav>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center px-8 py-20">
        {/* Profile Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl">
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-4xl">
              👨‍💻
            </div>
          </div>

          {/* Info */}
          <h1 className="text-3xl font-bold text-white text-center mb-2">
            About Me
          </h1>
          <p className="text-purple-300 text-center mb-6">
            Web Developer & AI Enthusiast
          </p>

          {/* Skills */}
          <div className="space-y-3 mb-6">
            <h2 className="text-lg font-semibold text-white">🛠️ Skills:</h2>
            <div className="flex flex-wrap gap-2">
              {["Laravel", "PHP", "MySQL", "Kotlin", "React", "Next.js", "XGBoost"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-purple-500/30 text-purple-200 rounded-full text-sm border border-purple-400/30 hover:bg-purple-500/50 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="text-white/80 text-center leading-relaxed">
            Saya sedang belajar React dan Next.js untuk menjadi Full-Stack Developer! 
            Ini adalah halaman pertama yang saya buat dengan Next.js. 🚀
          </p>
        </div>

        {/* Learning Note */}
        <div className="mt-8 p-4 bg-yellow-500/20 rounded-xl border border-yellow-400/30 max-w-md">
          <p className="text-yellow-200 text-sm text-center">
            💡 <strong>Tips:</strong> Halaman ini dibuat dengan membuat folder 
            <code className="bg-black/30 px-2 py-1 rounded mx-1">app/about/</code> 
            dan file <code className="bg-black/30 px-2 py-1 rounded mx-1">page.js</code>
          </p>
        </div>
      </main>
    </div>
  );
}
