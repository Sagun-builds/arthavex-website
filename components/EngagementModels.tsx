'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const models = [
  {
    id: 'dedicated',
    name: 'Dedicated Team',
    tagline: 'Your team. Your control.',
    icon: '🏗️',
    pricing: 'From $2,400/mo per FTE',
    commitment: '3-month minimum',
    bestFor: 'Ongoing operations, product teams, finance functions',
    features: [
      'Exclusively assigned professionals',
      'Direct daily communication',
      'Your tools, your processes',
      'Dedicated project manager',
      'Weekly performance reports',
      'SLA-backed delivery',
      'IP ownership with you',
      'Scale up/down monthly',
    ],
    highlight: true,
    badge: 'Most Popular',
  },
  {
    id: 'project',
    name: 'Project-Based',
    tagline: 'Fixed scope. Fixed price.',
    icon: '🎯',
    pricing: 'From $5,000 per project',
    commitment: 'No minimum',
    bestFor: 'One-time builds, audits, migrations, implementations',
    features: [
      'Defined deliverables & milestones',
      'Fixed budget transparency',
      'Dedicated project lead',
      'Weekly progress updates',
      'Defined acceptance criteria',
      'Post-launch support included',
      'IP transfer on completion',
      'No ongoing commitment',
    ],
    highlight: false,
    badge: 'Best for Pilots',
  },
  {
    id: 'hybrid',
    name: 'Hybrid Model',
    tagline: 'Flexible. Scalable. Smart.',
    icon: '⚡',
    pricing: 'Custom pricing',
    commitment: 'Flexible',
    bestFor: 'Seasonal demand, augmenting existing teams, variable workloads',
    features: [
      'Core + surge capacity model',
      'On-demand talent pool access',
      'Blended rate optimization',
      'Multi-service integration',
      'Dedicated account manager',
      'Priority 24hr onboarding',
      'Real-time utilization reports',
      'Scalable to 100+ on demand',
    ],
    highlight: false,
    badge: 'Enterprise Choice',
  },
];

export default function EngagementModels() {
  const [selected, setSelected] = useState('dedicated');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="engagement-models" className="section-padding" aria-labelledby="models-heading">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="section-eyebrow">Engagement Models</span>
          <h2 id="models-heading" className="section-title mb-4">
            Work the Way <span className="text-gradient">You Need To</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Three flexible engagement structures designed to match your operational model, budget cycle, and risk tolerance.
          </p>
        </div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {models.map((model, i) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelected(model.id)}
              className={`relative p-6 lg:p-7 rounded-2xl border cursor-pointer transition-all duration-300 ${
                model.highlight || selected === model.id
                  ? 'bg-primary/10 border-primary/40 shadow-glow ring-1 ring-primary/30 -translate-y-1'
                  : 'bg-secondary-800/50 border-secondary-700 hover:border-primary/25 hover:-translate-y-0.5'
              }`}
            >
              {model.badge && (
                <div className="absolute -top-3 left-6">
                  <span className={`badge text-xs px-3 py-1 ${
                    model.highlight ? 'bg-primary text-secondary-900' : 'badge-primary'
                  }`}>
                    {model.badge}
                  </span>
                </div>
              )}

              <div className="text-3xl mb-4 mt-1" aria-hidden="true">{model.icon}</div>
              <h3 className="text-xl font-bold text-white mb-1">{model.name}</h3>
              <p className="text-sm text-secondary-400 mb-4">{model.tagline}</p>

              <div className="space-y-1 mb-5">
                <div className="text-lg font-bold text-primary">{model.pricing}</div>
                <div className="text-xs text-secondary-400">{model.commitment} · {model.bestFor}</div>
              </div>

              <ul className="space-y-2 mb-6" role="list">
                {model.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-secondary-300">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="https://calendly.com/arthavex"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full justify-center ${model.highlight || selected === model.id ? 'btn-primary' : 'btn-secondary'} btn text-sm font-semibold py-3 rounded-xl block text-center`}
                aria-label={`Schedule consultation for ${model.name}`}
              >
                Get Started with {model.name}
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center text-sm text-secondary-500"
        >
          All models include a free 30-day transition support period. No hidden fees.{' '}
          <Link href="/engagement-models" className="text-primary hover:text-primary-400 underline underline-offset-2">
            Compare models in detail →
          </Link>
        </motion.p>
      </div>
    </section>
  );
}
