'use client';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const spokes = [
  { label: 'Singapore', flag: '🇸🇬', desc: 'APAC Hub', angle: 0 },
  { label: 'Australia', flag: '🇦🇺', desc: 'ANZ Market', angle: 60 },
  { label: 'United Kingdom', flag: '🇬🇧', desc: 'EMEA Hub', angle: 120 },
  { label: 'Canada', flag: '🇨🇦', desc: 'North America', angle: 180 },
  { label: 'United States', flag: '🇺🇸', desc: 'Enterprise Clients', angle: 240 },
  { label: 'European Union', flag: '🇪🇺', desc: 'EU Compliance', angle: 300 },
];

const benefits = [
  { icon: '⚡', title: 'Optimal Timezone', desc: 'Nepal\'s GMT+5:45 gives 4-6 hour overlap with EU mornings and AU afternoons simultaneously.' },
  { icon: '🏛️', title: 'Local Subsidiaries', desc: 'Legal entities in SG, AU, UK, CA — your contracts stay local, delivery stays efficient.' },
  { icon: '🔒', title: 'Data Sovereignty', desc: 'Processing stays in jurisdiction-compliant environments. GDPR, SOC2, and ISO-ready.' },
  { icon: '💰', title: '60-70% Cost Savings', desc: 'Nepal\'s talent market delivers Silicon Valley quality at 30-40% of Western fully-loaded costs.' },
];

export default function HubSpoke() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="model" className="section-padding overflow-hidden" aria-labelledby="model-heading">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="section-eyebrow">The ARTHAVEX Model</span>
          <h2 id="model-heading" className="section-title mb-4">
            Nepal Hub. <span className="text-gradient">Global Reach.</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            One delivery center. Six market presences. The efficiency of centralized talent with the trust of local relationships.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Visual hub-spoke diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
            aria-label="Hub and spoke model diagram showing Nepal center connected to global offices"
          >
            <div className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px]">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-primary/15" />
              <div className="absolute inset-[15%] rounded-full border border-primary/10" />

              {/* Center Nepal hub */}
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.5, type: 'spring', stiffness: 200 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <div className="relative">
                  {/* Pulse rings */}
                  <div className="absolute inset-0 -m-3 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: '3s' }} aria-hidden="true" />
                  <div className="absolute inset-0 -m-6 rounded-full bg-primary/5 animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }} aria-hidden="true" />

                  <div className="relative w-20 h-20 rounded-full bg-secondary-800 border-2 border-primary shadow-glow flex flex-col items-center justify-center">
                    <span className="text-2xl leading-none">🇳🇵</span>
                    <span className="text-[9px] font-bold text-primary uppercase tracking-wide mt-1">Nepal</span>
                    <span className="text-[8px] text-secondary-400">HQ Hub</span>
                  </div>
                </div>
              </motion.div>

              {/* Spokes */}
              {spokes.map((spoke, i) => {
                const rad = (spoke.angle - 90) * (Math.PI / 180);
                const r = 48; // percent radius
                const x = 50 + r * Math.cos(rad);
                const y = 50 + r * Math.sin(rad);

                return (
                  <motion.div
                    key={spoke.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.45, type: 'spring', stiffness: 180 }}
                    style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                    className="absolute z-10"
                  >
                    {/* Connector line */}
                    <svg
                      className="absolute pointer-events-none"
                      style={{
                        left: '50%',
                        top: '50%',
                        width: '1px',
                        height: `${r * 2.4}px`,
                        transformOrigin: 'top',
                        transform: `rotate(${spoke.angle + 180}deg)`,
                        opacity: 0.3,
                      }}
                      aria-hidden="true"
                    >
                      <line x1="0" y1="0" x2="0" y2="100%" stroke="#06B6D4" strokeWidth="1" strokeDasharray="4 4" />
                    </svg>

                    <div className="relative w-14 h-14 rounded-full bg-secondary-800 border border-secondary-600 hover:border-primary/50 transition-colors flex flex-col items-center justify-center group cursor-default shadow-md">
                      <span className="text-xl leading-none">{spoke.flag}</span>
                      <span className="text-[8px] font-semibold text-secondary-400 group-hover:text-primary transition-colors text-center leading-tight mt-0.5 px-1">
                        {spoke.label.split(' ')[0]}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Benefits list */}
          <div className="flex flex-col gap-5">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: 32 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-4 p-5 bg-secondary-800/50 border border-secondary-700 rounded-2xl hover:border-primary/30 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-105 transition-transform">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
                  <p className="text-sm text-secondary-400 leading-relaxed">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
