export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <a href="#home" className="text-2xl font-black tracking-tight">
              <span className="text-[var(--accent)]">/</span>RELY
            </a>
            <p className="text-gray-400 text-sm mt-2">
              Your Trusted Partner in Digital & TIC Solutions
            </p>
          </div>

          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#home" className="hover:text-white transition">
              Home
            </a>
            <a href="#services" className="hover:text-white transition">
              Services
            </a>
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
            <a
              href="https://erp.rely.tn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              ERP Portal
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Rely — rely.tn. All rights reserved.</p>
          <p>
            2nd Year Computer Engineering 2025/2026 — Project ASR (CC) — Group D
          </p>
        </div>
      </div>
    </footer>
  );
}
