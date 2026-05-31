'use client';
import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';

const metrics = [
  { value: 100, suffix: '+', label: 'Skilled Professionals', icon: '👥' },
  { value: 99.8, suffix: '%', label: 'Accuracy Rate', icon: '✅' },
  { value: 5, suffix: ' Days', label: 'Month-End Close', icon: '📅' },
  { value: 24, suffix: '/7', label: 'Global Coverage', icon: '🌐' },
  { value: 65, suffix: '%', label: 'Average Cost Savings', icon: '💰' },
];

const testimonials = [
  {
    quote: "ARTHAVEX replaced our internal accounting team while cutting costs by 65%. The month-end close now takes 5 days instead of 3 weeks. I genuinely wish we had done this 3 years earlier.",
    author: "Sarah Mitchell",
    title: "CFO",
    company: "CloudScale SaaS",
    initials: "SM",
    color: "bg-primary",
  },
  {
    quote: "We scaled from 3 to 22 engineers in 6 weeks without a single bad hire. The quality of their pre-vetted talent is indistinguishable from our in-house team — except the cost line looks completely different.",
    author: "James Park",
    title: "CTO",
    company: "FinTech Ventures Ltd",
    initials: "JP",
    color: "bg-success",
  },
  {
    quote: "Timezone was our biggest concern. Nepal's UTC+5:45 means my London team gets answers before 9am every day. Real-time collaboration, not async delays. That was the game-changer.",
    author: "Emma Thornton",
    title: "COO",
    company: "GrowthOps UK",
    initials: "ET",
    color: "bg-warning",
  },
  {
    quote: "Our legal team was skeptical about data security. ARTHAVEX's SOC2 compliance and GDPR documentation satisfied every concern within a week. Onboarded 15 BPO agents the following month.",
    author: "Michael Chen",
    title: "VP Operations",
    company: "Pacific Commerce Group",
    initials: "MC",
    color: "bg-primary",
  },
];

const clientLogos = [
  { name: 'TechCorp SaaS', initials: 'TC' },
  { name: 'FinTech Ventures', initials: 'FV' },
  { name: 'GrowthOps UK', initials: 'GO' },
  { name: 'Pacific Commerce', initials: 'PC' },
  { name: 'CloudScale', initials: 'CS' },
  { name: 'DataFlow Inc', initials: 'DF' },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(parseFloat((eased * target).toFixed(1)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function MetricCard({ metric, inView }: { metric: typeof metrics[0]; inView: boolean }) {
  const count = useCountUp(metric.value, 1800, inView);
  const display = Number.isInteger(metric.value) ? Math.round(count) : count.toFixed(1);

  return (
    <div className="text-center p-5 bg-secondary-800/50 border border-secondary-700 rounded-2xl">
      <div className="text-2xl mb-2" aria-hidden="true">{metric.icon}</div>
      <div className="text-3xl md:text-4xl font-black text-gradient">
        {display}{metric.suffix}
      </div>
      <div className="text-xs text-secondary-400 uppercase tracking-widest mt-1 font-medium">{metric.label}</div>
    </div>
  );
}

export default function SocialProof() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const { ref: metricsRef, inView: metricsInView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const { ref: testimonialsRef, inView: testimonialsInView } = useInView({ triggerOnce: true, threshold: 0.2 });

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="social-proof" className="section-padding bg-secondary-900/40" aria-labelledby="proof-heading">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="section-eyebrow">Proven Results</span>
          <h2 id="proof-heading" className="section-title mb-4">
            Numbers That <span className="text-gradient">Don&apos;t Lie</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Real outcomes from real enterprise clients across IT, Finance, HR, and BPO.
          </p>
        </div>

        {/* Metrics */}
        <div ref={metricsRef} className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24 }}
              animate={metricsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.55 }}
            >
              <MetricCard metric={metric} inView={metricsInView} />
            </motion.div>
          ))}
        </div>

        {/* Client logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={metricsInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <p className="text-center text-xs text-secondary-500 uppercase tracking-widest mb-6 font-medium">
            Trusted by enterprise teams at
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {clientLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center gap-2 px-5 py-2.5 bg-secondary-800/60 border border-secondary-700 rounded-xl text-secondary-400 text-sm font-medium hover:border-secondary-600 transition-colors"
                title={logo.name}
              >
                <div className="w-7 h-7 rounded-lg bg-secondary-700 flex items-center justify-center text-xs font-bold text-white">
                  {logo.initials}
                </div>
                {logo.name}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <div ref={testimonialsRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="flex justify-center mb-6" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#F59E0B" className="text-warning">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-lg md:text-xl text-white font-medium leading-relaxed mb-8">
                &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
              </blockquote>

              <div className="flex items-center justify-center gap-3">
                <div className={`w-10 h-10 rounded-full ${testimonials[activeTestimonial].color} flex items-center justify-center text-white font-bold text-sm`}>
                  {testimonials[activeTestimonial].initials}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white text-sm">{testimonials[activeTestimonial].author}</div>
                  <div className="text-xs text-secondary-400">
                    {testimonials[activeTestimonial].title} · {testimonials[activeTestimonial].company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeTestimonial}
                aria-label={`View testimonial ${i + 1}`}
                onClick={() => setActiveTestimonial(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === activeTestimonial ? 'bg-primary w-6' : 'bg-secondary-600 hover:bg-secondary-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
