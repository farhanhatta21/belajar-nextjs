export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/90 border-t border-white/10 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <p className="text-white font-bold">⚡ NextJS Tutorial</p>
            <p className="text-white/50 text-sm">
              © {currentYear} - Belajar React & Next.js
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a 
              href="https://github.com" 
              target="_blank"
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              🐙
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank"
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              💼
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank"
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              📸
            </a>
          </div>

          {/* Tech Stack */}
          <div className="flex gap-2 text-sm">
            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full">React</span>
            <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full">Next.js</span>
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full">Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
