import {
  Server,
  Cloud,
  Code,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Infrastructure & Networks",
    desc: "Server deployment, LAN/WAN networks, VPN, firewalls, and complete infrastructure management.",
  },
  {
    icon: Cloud,
    title: "Cloud & Virtualization",
    desc: "Cloud migration, VPS management, Docker containerization, and hybrid architecture design.",
  },
  {
    icon: Code,
    title: "Web Development & ERP",
    desc: "Professional websites, ODOO ERP integration, customization, and business process automation.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Security audits, system hardening, access management, and log monitoring.",
  },
  {
    icon: Headphones,
    title: "Support & Maintenance",
    desc: "Technical assistance, system monitoring, incident management, and 24/7 support.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Comprehensive IT solutions tailored for SMEs and large
            organizations across Tunisia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition group"
            >
              <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center mb-5 group-hover:bg-[var(--primary)] transition">
                <s.icon
                  size={24}
                  className="text-[var(--primary)] group-hover:text-white transition"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {s.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
