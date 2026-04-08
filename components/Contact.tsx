import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Ready to modernize your IT infrastructure? Contact us today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                <Mail size={22} className="text-[var(--primary)]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Email</h3>
                <a
                  href="mailto:contact@rely.tn"
                  className="text-[var(--primary)] hover:underline"
                >
                  contact@rely.tn
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                <Phone size={22} className="text-[var(--primary)]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Phone</h3>
                <p className="text-gray-600">+216 71 000 000</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={22} className="text-[var(--primary)]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Address</h3>
                <p className="text-gray-600">
                  Rue du Lac Biwa, Les Berges du Lac
                  <br />
                  Tunis 1053, Tunisia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
                <ExternalLink size={22} className="text-[var(--accent)]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">ERP Portal</h3>
                <a
                  href="https://erp.rely.tn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  erp.rely.tn
                </a>
                <p className="text-gray-400 text-sm mt-1">
                  Client portal powered by ODOO 17
                </p>
              </div>
            </div>
          </div>

          {/* CTA card */}
          <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-2xl p-10 text-white flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4">
              Let&apos;s Build Together
            </h3>
            <p className="text-white/80 mb-8 leading-relaxed">
              Whether you need infrastructure setup, cloud migration, ERP
              deployment, or security hardening — Rely has the expertise to
              deliver.
            </p>
            <a
              href="mailto:contact@rely.tn"
              className="inline-flex items-center justify-center gap-2 bg-white text-[var(--primary)] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition w-fit"
            >
              <Mail size={18} />
              Send us an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
