import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="text-gold font-bold text-2xl tracking-wider">
              FA<span className="text-white">.</span>
            </span>
            <p className="text-gray-500 text-sm mt-1">
              Web3 Creative · Content · Community · Spaces
            </p>
          </div>

          <div className="flex gap-6 text-sm text-gray-500 uppercase tracking-widest">
            {['about', 'portfolio', 'services', 'contact'].map((p) => (
              <Link
                key={p}
                to={`/${p}`}
                className="hover:text-gold transition-colors duration-200"
              >
                {p}
              </Link>
            ))}
          </div>

          <div className="flex gap-4">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-sm border border-gold/30 flex items-center justify-center text-gold/70 hover:text-gold hover:border-gold hover:shadow-[0_0_12px_rgba(201,168,76,0.4)] transition-all duration-200"
            >
              𝕏
            </a>
          </div>
        </div>

        <div className="section-divider my-8" />

        <p className="text-center text-gray-600 text-xs tracking-wide">
          © {new Date().getFullYear()} Adekeye Firdaus Ajoke. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
