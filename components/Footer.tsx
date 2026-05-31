import Link from 'next/link';

const services = [
  { label: 'IT Delivery Centers', href: '/services#it-delivery' },
  { label: 'Finance & Accounting', href: '/services#finance' },
  { label: 'HR Outsourcing', href: '/services#hr' },
  { label: 'BPO / Back-Office', href: '/services#bpo' },
];

const company = [
  { label: 'Why ARTHAVEX', href: '/#why-arthavex' },
  { label: 'Engagement Models', href: '/engagement-models' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'FAQ', href: '/#faq' },
];

const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
  { label: 'Data Processing', href: '/dpa' },
];

const offices = [
  { city: 'Kathmandu', country: 'Nepal 🇳🇵', role: 'Global HQ & Delivery' },
  { city: 'Singapore', country: 'Singapore 🇸🇬', role: 'APAC Subsidiary' },
  { city: 'Sydney', country: 'Australia 🇦🇺', role: 'ANZ Subsidiary' },
  { city: 'London', country: 'United Kingdom 🇬🇧', role: 'EMEA Subsidiary' },
  { city: 'Toronto', country: 'Canada 🇨🇦', role: 'North America' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary-900 border-t border-secondary-800" role="contentinfo">
      <div className="container-custom">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group w-fit" aria-label="ARTHAVEX Systems home">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-glow">
                <span className="text-secondary-900 font-black text-lg select-none">A</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black text-white text-base tracking-tight">ARTHAVEX</span>
                <span className="text-primary text-[10px] font-semibold tracking-widest uppercase">Systems</span>
              </div>
            </Link>

            <p className="text-secondary-400 text-sm leading-relaxed mb-5 max-w-xs">
              Enterprise-grade IT, Finance, and BPO outsourcing delivered from Nepal.
              60-70% cost savings. Zero quality compromise.
            </p>

            <div className="flex items-center gap-2 mb-3">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary flex-shrink-0" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <a href="mailto:hello@arthavex.com" className="text-sm text-secondary-300 hover:text-white transition-colors">
                hello@arthavex.com
              </a>
            </div>
            <div className="flex items-center gap-2 mb-5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary flex-shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <a href="https://arthavex.com" className="text-sm text-secondary-300 hover:text-white transition-colors">
                arthavex.com
              </a>
            </div>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/company/arthavex-systems"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-800 border border-secondary-700 rounded-xl text-secondary-300 hover:text-white hover:border-primary/40 transition-all text-sm font-medium"
              aria-label="ARTHAVEX on LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Services</h3>
            <ul className="space-y-2.5" role="list">
              {services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-secondary-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Company</h3>
            <ul className="space-y-2.5" role="list">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-secondary-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Offices</h3>
            <ul className="space-y-3" role="list">
              {offices.map((office) => (
                <li key={office.city} className="text-sm">
                  <div className="text-white font-medium">{office.city}, {office.country}</div>
                  <div className="text-secondary-500 text-xs">{office.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compliance badges */}
        <div className="py-5 border-t border-secondary-800 flex flex-wrap gap-3 justify-center">
          {['SOC 2 Type II', 'GDPR Ready', 'ISO 27001', 'VAPT Tested', 'HIPAA Aware'].map((badge) => (
            <span key={badge} className="text-xs px-3 py-1 bg-secondary-800/60 border border-secondary-700 rounded-full text-secondary-500 font-medium">
              {badge}
            </span>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-secondary-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-secondary-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} ARTHAVEX Systems Pvt. Ltd. All rights reserved.
            Registered in Nepal · Subsidiaries in SG, AU, UK, CA.
          </p>
          <nav className="flex flex-wrap gap-4 justify-center" aria-label="Legal navigation">
            {legal.map((item) => (
              <Link key={item.href} href={item.href} className="text-secondary-500 hover:text-secondary-300 text-xs transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
