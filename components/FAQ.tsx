'use client';
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "Isn't offshore outsourcing risky?",
    answer: "Not with ARTHAVEX. We maintain SOC2 Type II compliance, GDPR readiness, and ISO 27001 frameworks. Every engagement includes an NDA, IP assignment clause, and data processing agreement reviewed by your legal team. We've operated across regulated industries — FinTech, HealthTech, SaaS — with zero security incidents.",
  },
  {
    question: "How quickly can a team be onboarded?",
    answer: "Typically 10–14 days from signed agreement to first delivery. We maintain a pre-vetted talent pool matched to common role profiles. Week 1: kickoff, access provisioning, onboarding call. Week 2: first sprint or deliverable. For urgent needs, we've onboarded teams in 5 business days.",
  },
  {
    question: "What's the real quality like? Not just on paper.",
    answer: "Our professionals are graduates of Nepal's top engineering and commerce universities, many with international certifications (AWS, CPA, PMP, ACCA). We run a 3-stage vetting process: technical assessment, English proficiency test, and cultural fit interview. We also offer a 30-day quality guarantee — if you're not satisfied, we replace the resource at no charge.",
  },
  {
    question: "How do you handle time zone differences?",
    answer: "Nepal's UTC+5:45 timezone naturally overlaps with EU business mornings and AU afternoons simultaneously. For US clients, our teams extend hours to 10pm Nepal time to cover EST business hours. Combined with our local subsidiaries in SG, AU, UK, and CA, you always have a local point of contact during your business hours.",
  },
  {
    question: "What if the quality isn't what I expected?",
    answer: "We offer a 30-day replacement guarantee on all dedicated team placements. If a resource isn't meeting your standards, we replace them within 5 business days at no additional cost. For project-based work, we don't release final payment until you've signed off on acceptance criteria. Our 99.8% client retention rate speaks to how rarely this comes up.",
  },
  {
    question: "How do contracts and IP ownership work?",
    answer: "All IP created during your engagement is exclusively yours. We use a work-for-hire agreement structure, meaning any code, financial models, documents, or data belong to you from the moment of creation. Our contracts are governed by your jurisdiction of choice — UK, AU, SG, or CA — through our local subsidiaries.",
  },
  {
    question: "What's the minimum engagement size?",
    answer: "We start at 2 FTEs (full-time equivalents) for dedicated teams, and $5,000 for project-based work. There's no upper limit — we've scaled teams to 80+ professionals for enterprise clients. Our hybrid model can accommodate variable demand with a core team of 3 and surge capacity for up to 50.",
  },
  {
    question: "How do I manage a remote team in Nepal day-to-day?",
    answer: "Your team integrates with your existing tools — Slack, Teams, Jira, Linear, GitHub, whatever you use. Each engagement includes a dedicated Arthavex account manager who handles day-to-day escalations, performance monitoring, and HR admin. You manage the work; we manage the people. Weekly performance dashboards keep you informed without micromanagement.",
  },
  {
    question: "Can I visit the Nepal office?",
    answer: "Absolutely. We welcome client visits to our Kathmandu delivery center. Many clients schedule quarterly in-person reviews. We can arrange everything from airport transfers to team dinners. Meeting your team in person often accelerates collaboration quality significantly.",
  },
  {
    question: "What's the exit process if I need to stop?",
    answer: "Our dedicated model has a 30-day notice period after the initial 3-month commitment. There are no penalties, no exit fees, and no data retention. We provide a full knowledge transfer package including documentation, credentials, and handover sessions. We've found that our exit process is often what convinces former clients to return.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className={`border rounded-2xl overflow-hidden transition-colors duration-200 ${
        isOpen ? 'border-primary/40 bg-primary/5' : 'border-secondary-700 bg-secondary-800/40 hover:border-secondary-600'
      }`}
    >
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1 focus-visible:ring-offset-secondary"
      >
        <span className={`font-semibold text-base leading-snug transition-colors ${isOpen ? 'text-primary' : 'text-white'}`}>
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
            isOpen ? 'border-primary bg-primary/10 text-primary' : 'border-secondary-600 text-secondary-400'
          }`}
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="px-6 pb-5 text-sm text-secondary-300 leading-relaxed border-t border-secondary-700/50 pt-4">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="faq" className="section-padding bg-secondary-900/30" aria-labelledby="faq-heading">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="section-eyebrow">FAQ</span>
          <h2 id="faq-heading" className="section-title mb-4">
            Questions We <span className="text-gradient">Hear Every Day</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Honest answers to the questions every VP, CFO, and CTO asks before signing.
          </p>
        </div>

        <div ref={ref} className="max-w-3xl mx-auto flex flex-col gap-3">
          {inView && faqs.map((faq, i) => (
            <FAQItem key={faq.question} faq={faq} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="text-secondary-400 mb-4 text-sm">
            Still have questions? We answer within 2 business hours.
          </p>
          <a
            href="mailto:hello@arthavex.com"
            className="btn-secondary"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Email Us Directly
          </a>
        </motion.div>
      </div>
    </section>
  );
}
