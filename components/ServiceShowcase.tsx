'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const services = [
  {
    id: 'it-delivery',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    name: 'IT Delivery Centers',
    shortDesc: 'Full-stack engineering teams — React, Node.js, Python, Java, .NET, cloud-native. Onboarded in 2 weeks.',
    capabilities: ['Full-Stack Development', 'QA & Testing', 'DevOps & CI/CD', 'Cloud Migration', '24/7 Support'],
    savings: '65%',
    teamSize: '2–50+ engineers',
    cta: 'Build Your Tech Team',
    highlight: true,
    color: 'from-primary/15 to-primary/5',
    border: 'border-primary/30',
  },
  {
    id: 'finance',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    name: 'Finance & Accounting',
    shortDesc: 'Month-end close in 5 days. AP/AR automation, FP&A support, IFRS/GAAP compliance — at 60% lower cost.',
    capabilities: ['Accounts Payable/Receivable', 'Month-End Close', 'FP&A Support', 'Tax Compliance', 'Audit Readiness'],
    savings: '62%',
    teamSize: '2–20+ accountants',
    cta: 'Outsource Finance',
    highlight: false,
    color: 'from-success/10 to-success/5',
    border: 'border-success/25',
  },
  {
    id: 'hr',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    name: 'HR Outsourcing',
    shortDesc: 'Talent acquisition, payroll processing, onboarding, and benefits administration — streamlined globally.',
    capabilities: ['Talent Acquisition', 'Payroll Processing', 'Employee Onboarding', 'Benefits Admin', 'HR Analytics'],
    savings: '58%',
    teamSize: '2–15+ HR specialists',
    cta: 'Simplify HR',
    highlight: false,
    color: 'from-warning/10 to-warning/5',
    border: 'border-warning/25',
  },
  {
    id: 'bpo',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    name: 'BPO / Back-Office',
    shortDesc: 'Customer support, data entry, document processing, and operations management at enterprise scale.',
    capabilities: ['Customer Support', 'Data Entry & Processing', 'Document Management', 'Quality Assurance', 'Process Automation'],
    savings: '70%',
    teamSize: '5–100+ agents',
    cta: 'Optimize Operations',
    highlight: false,
    color: 'from-secondary-600/30 to-secondary-700/10',
    border: 'border-secondary-600/40',
  },
];

export default function ServiceShowcase() {
  const [hovered, setHovered] = useState<string | null>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="section-padding" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="section-eyebrow">Our Services</span>
          <h2 id="services-heading" className="section-title mb-4">
            Enterprise Capabilities. <span className="text-gradient">Nepal Efficiency.</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Four core service lines, each with dedicated specialist teams, proven processes, and measurable outcomes.
          </p>
        </div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              className={`relative p-6 lg:p-8 rounded-2xl bg-gradient-to-br ${service.color} border ${service.border} transition-all duration-300 ${
                hovered === service.id ? '-translate-y-1 shadow-glow' : ''
              } ${service.highlight ? 'ring-1 ring-primary/40' : ''}`}
            >
              {service.highlight && (
                <div className="absolute -top-3 left-6">
                  <span className="badge-primary text-xs px-3 py-1">Most Popular</span>
                </div>
              )}

              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-primary flex-shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{service.name}</h3>
                  <p className="text-sm text-secondary-300 leading-relaxed">{service.shortDesc}</p>
                </div>
              </div>

              {/* Capabilities */}
              <div className="flex flex-wrap gap-2 mb-5">
                {service.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="text-xs px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-secondary-300 font-medium"
                  >
                    {cap}
                  </span>
                ))}
              </div>

              {/* Metrics row */}
              <div className="flex items-center gap-4 mb-5 pt-4 border-t border-white/10">
                <div>
                  <div className="text-2xl font-black text-gradient">{service.savings}</div>
                  <div className="text-xs text-secondary-400 uppercase tracking-wide">Cost Savings</div>
                </div>
                <div className="w-px h-8 bg-white/10" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">{service.teamSize}</div>
                  <div className="text-xs text-secondary-400 uppercase tracking-wide">Team Size</div>
                </div>
              </div>

              <Link
                href={`/services#${service.id}`}
                className="btn-secondary w-full justify-center text-sm"
                aria-label={`Learn more about ${service.name}`}
              >
                {service.cta}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 text-center"
        >
          <Link href="/services" className="btn-ghost text-secondary-300 hover:text-white">
            View full service capabilities →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
