import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-[#1a73b5] text-white"
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-block mb-6 px-4 py-1 rounded-full border border-white/20 text-sm text-white/80">
          Tunisian IT Solutions Company
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Your Trusted Partner in{" "}
          <span className="text-[var(--accent)]">Digital</span> &{" "}
          <span className="text-[var(--accent)]">TIC</span> Solutions
        </h1>

        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10">
          From infrastructure and cloud to cybersecurity and ERP — Rely empowers
          businesses across Tunisia with modern, reliable IT services.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://erp.rely.tn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition"
          >
            Access ERP Portal <ArrowRight size={20} />
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold text-lg transition"
          >
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
