'use client';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const benefits = [
  '30-minute strategy call, no sales pitch',
  'Custom cost savings estimate for your org',
  'Team profile & capability overview',
  'No commitment required',
];

export default function CTASection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      aria-labelledby="cta-heading"
      ref={ref}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-secondary to-secondary-900" aria-hidden="true" />
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/10 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="section-eyebrow mb-6">Ready to Start?</span>

          <h2 id="cta-heading" className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Scale with{' '}
            <span className="text-gradient">Confidence</span>
            <br />
            Starting This Month
          </h2>

          <p className="text-lg md:text-xl text-secondary-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 50+ enterprise teams that have already offloaded IT, Finance, HR, and BPO operations
            to ARTHAVEX — and are reinvesting the savings into growth.
          </p>

          {/* Benefit checklist */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10"
            role="list"
          >
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2 text-sm text-secondary-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success flex-shrink-0" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {benefit}
              </li>
            ))}
          </motion.ul>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <a
              href="https://calendly.com/arthavex"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-lg pulse-glow"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Schedule Free Consultation
            </a>
            <a
              href="mailto:hello@arthavex.com"
              className="btn-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Email hello@arthavex.com
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-xs text-secondary-500"
          >
            Typically respond within 2 business hours · No spam, ever · Unsubscribe anytime
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
