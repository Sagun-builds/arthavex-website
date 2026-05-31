'use client';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const differentiators = [
  {
    icon: '💰',
    stat: '60-70%',
    title: 'Cost Savings',
    desc: 'Nepal\'s cost structure vs. Western talent markets delivers 60-70% savings on fully-loaded employment costs — without sacrificing seniority or output quality.',
    evidence: 'Verified across 50+ client engagements',
    color: 'text-success',
  },
  {
    icon: '👥',
    stat: '100+',
    title: 'Skilled Professionals',
    desc: 'Pre-vetted engineers, accountants, HR specialists, and BPO agents. English-proficient, internationally trained, and ready to integrate with your team from day one.',
    evidence: 'Average 4.2 years experience',
    color: 'text-primary',
  },
  {
    icon: '🌐',
    stat: '24/7',
    title: 'Global Coverage',
    desc: 'Nepal\'s timezone (UTC+5:45) naturally overlaps with EU mornings and AU afternoons. Combined with local subsidiaries in SG, AU, UK, CA — true follow-the-sun delivery.',
    evidence: '< 2hr avg response time',
    color: 'text-warning',
  },
  {
    icon: '🔐',
    stat: 'SOC2',
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II, GDPR readiness, ISO 27001 framework, VAPT testing, encrypted data handling. Your IP and client data are protected to the same standard as your own infrastructure.',
    evidence: 'Zero data breach incidents',
    color: 'text-danger',
  },
  {
    icon: '⚡',
    stat: '2 Weeks',
    title: 'Fast Onboarding',
    desc: 'From signed contract to productive team: 14 days. Pre-trained talent pool, proven onboarding playbooks, and dedicated client success managers mean no wasted ramp time.',
    evidence: 'Avg 11 days to first delivery',
    color: 'text-primary',
  },
  {
    icon: '📊',
    stat: '99.8%',
    title: 'Accuracy Rate',
    desc: 'Rigorous QA processes, dual-review protocols, and automated testing suites. Whether it\'s financial reporting or software deployment, accuracy is non-negotiable.',
    evidence: 'Measured across all service lines',
    color: 'text-success',
  },
  {
    icon: '🤝',
    stat: 'Local',
    title: 'Subsidiaries',
    desc: 'Legal entities in SG, AU, UK, CA mean you contract locally, pay locally, and stay compliant locally — while benefiting from Nepal-based delivery economics.',
    evidence: 'In 4 key enterprise markets',
    color: 'text-warning',
  },
  {
    icon: '📈',
    stat: 'Elastic',
    title: 'Scale Up/Down',
    desc: 'Start with 2 people. Scale to 50+. No hiring freeze headaches, no severance exposure. Adjust team size in 2-week increments as your business demands change.',
    evidence: 'No lock-in contracts',
    color: 'text-primary',
  },
];

export default function WhyArthavex() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="why-arthavex" className="section-padding bg-secondary-900/40" aria-labelledby="why-heading">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="section-eyebrow">Why ARTHAVEX</span>
          <h2 id="why-heading" className="section-title mb-4">
            Built Different. <span className="text-gradient">Proven Differently.</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Eight reasons why 50+ enterprise clients choose ARTHAVEX — and stay with us.
          </p>
        </div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group p-5 bg-secondary-800/60 border border-secondary-700 rounded-2xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl mb-3" aria-hidden="true">{item.icon}</div>
              <div className={`text-2xl font-black mb-1 ${item.color}`}>{item.stat}</div>
              <h3 className="font-bold text-white mb-2 text-base">{item.title}</h3>
              <p className="text-xs text-secondary-400 leading-relaxed mb-3">{item.desc}</p>
              <div className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success flex-shrink-0" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-[11px] text-success font-medium">{item.evidence}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="https://calendly.com/arthavex"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-lg"
          >
            See How We&apos;re Different — Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
