const techStack = [
  "RHEL 9",
  "Docker",
  "ODOO 17",
  "PostgreSQL",
  "Nginx",
  "Let's Encrypt",
  "Next.js",
  "Tailwind CSS",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About <span className="text-[var(--primary)]">Rely</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Rely is a Tunisian company specialized in Information and
              Communication Technologies (ICT). Founded with the mission of
              making digital transformation accessible to SMEs and large
              organizations, Rely operates under the domain{" "}
              <strong>rely.tn</strong> and offers a complete range of IT
              services.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our approach combines modern containerized infrastructure with
              enterprise-grade ERP solutions, providing clients with reliable,
              scalable, and secure digital environments.
            </p>
            <p className="text-gray-500 text-sm italic">
              Academic project — 2nd Year Computer Engineering, Group D
              (2025/2026)
            </p>
          </div>

          {/* Right — Tech stack */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Our Technology Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {techStack.map((t) => (
                <span
                  key={t}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-[var(--primary)] hover:text-white transition cursor-default"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 p-6 bg-gray-50 rounded-xl">
              <h4 className="font-semibold text-gray-900 mb-3">
                Architecture Highlights
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--accent)] mt-1">&#9679;</span>
                  Containerized ODOO 17 ERP with Docker Compose
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--accent)] mt-1">&#9679;</span>
                  PostgreSQL 15 database with automated backups
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--accent)] mt-1">&#9679;</span>
                  Nginx reverse proxy with SSL (Let&apos;s Encrypt)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--accent)] mt-1">&#9679;</span>
                  Hardened RHEL 9 server with firewalld & fail2ban
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
