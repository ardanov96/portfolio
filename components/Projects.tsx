'use client';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SplitText from './SplitText';

const projects = [
  { name: 'Hillside Eden Ubud', thumb: '/hillsideeden.png', domain: 'Hospitality · Direct Booking & CMS',   engagement: 'Freelance',  desc: 'Full-stack hospitality monorepo for a luxury Ubud villa estate — official website, server-side direct booking engine, multi-property OTA dashboard, and custom headless CMS.', url: 'https://hillsideedenubud.com',         stack: ['Next.js 16','TypeScript','Prisma','PostgreSQL'], featured: true },
  { name: 'Trivgoo',            thumb: '/trivgoo.png',      domain: 'Travel Tech · OTA Platform',          engagement: 'Freelance',  desc: 'AI-driven Online Travel Agency platform with itinerary planner, real-time booking, flash sales, PDF/QR receipts, and multi-language support.', url: 'https://trivgoo-frontend.vercel.app/', stack: ['React','TypeScript','Node.js','MySQL','Redis'] },
  { name: 'Tika Jaya',         thumb: '/tikajaya.png',    domain: 'Enterprise · Performance & Bonus',    engagement: 'Freelance',  desc: 'Single-tenant Laravel enterprise system for employee KPI appraisal, project bonus pool allocation, and RAB cost & schedule control.', url: 'https://tikajaya.com/',                  stack: ['PHP','Laravel','MySQL'] },
  { name: 'Studio 3 Bali',     thumb: '/studio3bali.png', domain: 'Architecture · Lead Generation',      engagement: 'Freelance',  desc: 'Bilingual Astro SSG platform for a Bali architecture & design-build studio with interactive cost estimator and signed webhook pipeline to Laravel.', url: 'https://studio3bali.com/',               stack: ['Astro','TypeScript','Tailwind','Laravel'] },
  { name: 'Portalog',          thumb: '/portalog.png',    domain: 'SaaS · Freight & Logistics',          engagement: 'Freelance',  desc: 'End-to-end logistics management platform for freight forwarder and PPJK companies in Indonesia — shipment tracking, document management, and customs clearance workflow.', url: 'https://portalog.vercel.app/',           stack: ['Next.js','React','Tailwind'] },
  { name: 'Nusantacar',        thumb: '/nusantacar.png',  domain: 'Automotive · Car Rental',             engagement: 'Freelance',  desc: 'Niche luxury Lexus rental application in Jakarta featuring dynamic fleet catalog, multi-step booking flow, and Next.js SSR.', url: 'https://nusantacar.vercel.app/',         stack: ['Next.js','Tailwind','Framer Motion'] },
  { name: 'Tircademy',          thumb: '/tircademy.png',          domain: 'Media · News & Education Portal',     engagement: 'Freelance',  desc: 'General news, education, and industry insights portal covering health, construction, architecture, economy, and tourism with search and category navigation.', url: 'https://tircademy.com/',                 stack: ['PHP','Tailwind CSS'] },
  { name: 'Karya Rahayu',       thumb: '/karyarahayu.png',        domain: 'Retail · Building Materials',         engagement: 'Freelance',  desc: 'Building materials store & supplier website (Tika Jaya Group) for villa, resort, and hotel projects in Bali — natural stone, terrazzo sanitary, waterproofing, and SS316 hardware.', url: 'https://material.tikajaya.com/',         stack: ['Astro 5','Tailwind CSS','TypeScript','Sharp'] },
  { name: 'Nextfit',           thumb: '/nextfit.png',     domain: 'Hospitality · Fitness',               engagement: 'Freelance',  desc: 'Premium gym and fitness studio platform with class scheduling, membership tiers, and trainer profiles.', url: 'https://nextfit-chi.vercel.app/',        stack: ['Next.js','React','Tailwind'] },
  { name: 'Jinah Trade',       thumb: '/jinahtrade.png',  domain: 'FinTech · Forex Trading',             engagement: 'Freelance',  desc: 'High-performance Forex trading frontend with real-time data visualization and trading interface for financial markets.', url: 'https://jinah-trade.vercel.app/',        stack: ['Next.js','React','Chart.js'] },
  { name: 'Fufawork',          thumb: '/fufawork.png',    domain: 'SaaS · Workforce Management',         engagement: 'Freelance',  desc: 'Workforce management platform for HR operations, employee scheduling, and company productivity tools.', url: 'https://fufawork.vercel.app/',           stack: ['Next.js','React','Tailwind'] },
  { name: 'Sewa Excavator Tika Jaya', thumb: '/excavator-tikajaya.png', domain: 'Construction · Heavy Equipment', engagement: 'Freelance',  desc: 'Heavy equipment & excavator rental platform in Bali (3.5T–20T) for villa excavation, cut & fill, and land clearing — featuring unit catalog, pricing estimator, and WhatsApp booking.', url: 'https://excavator.tikajaya.com/',       stack: ['Cost Estimator','WhatsApp CTA','SEO'] },
  { name: 'Toyota Smile Life', thumb: '/toyotasmile.png', domain: 'Automotive · Workforce · Japan',      engagement: 'PT. Appkey', desc: 'Company profile website for Toyota Smile Life, a Toyota Group company in Japan offering senior living, staffing, and life services. Built during tenure at PT. Appkey.', url: 'https://www.toyotasmile-h.jp/',          stack: ['PHP','Laravel','MySQL','Material CSS'] },
];

// ── 3D tilt card ──
function TiltCard({ children, className, href }: {
  children: React.ReactNode; className?: string; href: string;
}) {
  const ref   = useRef<HTMLDivElement>(null);
  const rotX  = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotY  = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const glowX = useTransform(rotY, [-10, 10], ['0%', '100%']);
  const glowY = useTransform(rotX, [10, -10], ['0%', '100%']);

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    rotX.set(-((e.clientY - rect.top)  / rect.height - 0.5) * 8);
    rotY.set( ((e.clientX - rect.left) / rect.width  - 0.5) * 8);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { rotX.set(0); rotY.set(0); }}
      onClick={() => window.open(href, '_blank', 'noreferrer')}
      data-cursor
      style={{
        rotateX: rotX, rotateY: rotY,
        transformPerspective: 800,
        cursor: 'none',       
        pointerEvents: 'auto', 
      }}
      className={className}
    >
      {/* Moving gold sheen */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(201,168,76,0.07) 0%, transparent 65%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" ref={ref} className="py-32 px-8 md:px-16 bg-[#080808]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-tag">04 — Projects</div>
        <div className="font-display font-light mb-6"
          style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)', lineHeight: 1.15 }}>
          <div className="flex flex-wrap items-baseline gap-x-[0.25em]">
            <SplitText text="Selected"
              as="span" className="text-white"
              style={{ fontSize: 'inherit', fontFamily: 'var(--font-display)', fontWeight: 300 }}
              delay={0.1} stagger={0.07} />
            <SplitText text="work."
              as="span" className="italic text-gold"
              style={{ fontSize: 'inherit', fontFamily: 'var(--font-display)', fontWeight: 300 }}
              delay={0.24} stagger={0.07} />
          </div>
        </div>
        <p className="text-soft text-sm mb-14 max-w-2xl leading-relaxed">
          All web projects below were delivered as <span className="text-light">Freelance</span> engagements, except <span className="text-light">Toyota Smile Life</span> which was built during tenure at <span className="text-gold">PT. Appkey</span>.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
        variants={container}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
      >
        {projects.map((p) => (
          <motion.div key={p.name} variants={cardVariant} style={{ transformStyle: 'preserve-3d' }}>
            <TiltCard
              href={p.url}
              className="group relative bg-panel border border-[#1e1e1e] hover:border-[#8a6825] transition-all duration-400 block overflow-hidden h-full"
            >

              {/* ── Thumbnail ── */}
              <div className="h-44 bg-[#0d0d0d] border-b border-[#1e1e1e] relative overflow-hidden">

                {/* Subtle fallback label when screenshot isn't available yet */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none select-none">
                  <span className="font-display text-2xl font-light text-white/80">{p.name}</span>
                  <span className="font-mono text-[0.52rem] tracking-[0.16em] uppercase text-gold/70 mt-1">
                    {p.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                </div>

                {/* Screenshot */}
                <img
                  src={p.thumb}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  style={{ filter: 'brightness(0.82) saturate(0.85)' }}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />

                {/* Hover overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

                {/* Featured badge */}
                {p.featured && (
                  <motion.div
                    className="absolute top-3 left-3 font-mono text-[0.55rem] tracking-[0.15em] uppercase px-2 py-1 border border-gold text-gold bg-[#080808]/80 z-10"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    Featured
                  </motion.div>
                )}

                {/* Arrow — kanan atas, anchor proper untuk right-click */}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="absolute top-3 right-3 z-10 w-8 h-8 border border-[#333] bg-[#080808]/80 flex items-center justify-center text-[#555] text-sm hover:border-gold hover:text-gold hover:-rotate-45 transition-all duration-300"
                >
                  ↗
                </a>
              </div>

              {/* ── Body ── */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="font-mono text-[0.58rem] tracking-[0.18em] uppercase text-gold">
                    {p.domain}
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[0.5rem] tracking-[0.12em] uppercase px-2 py-0.5 border ${
                      p.engagement === 'PT. Appkey'
                        ? 'border-gold/50 text-gold bg-gold/5'
                        : 'border-[#262626] text-soft'
                    }`}
                  >
                    {p.engagement}
                  </span>
                </div>

                <div className="overflow-hidden mb-2">
                  <motion.div
                    className="font-display text-2xl font-light text-white group-hover:text-gold-lt transition-colors duration-300"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.3 }}
                  >
                    {p.name}
                  </motion.div>
                </div>

                <p className="text-soft text-xs leading-[1.75] mb-4">{p.desc}</p>

                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map(s => (
                    <motion.span key={s}
                      className="font-mono text-[0.55rem] tracking-[0.08em] px-2 py-0.5 border border-[#1e1e1e] text-[#555]"
                      whileHover={{ borderColor: 'rgba(201,168,76,0.4)', color: '#c9a84c' }}
                      transition={{ duration: 0.2 }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>

            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}