'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import SplitText from './SplitText';

const jobs = [
  {
    period: 'Jul 2025 – Present',
    role: 'Web Developer',
    company: 'Freelance',
    desc: 'Developed and maintained client websites and web systems end-to-end — covering backend, database, frontend, and deployment. Built Hillside Eden Ubud (hillsideedenubud.com) alongside Studio 3 Bali (studio3bali.com), as well as Tika Jaya (tikajaya.com) and other freelance web applications.',
    tags: ['Next.js', 'Laravel', 'Node.js', 'Prisma', 'PostgreSQL', 'MySQL'],
  },
  {
    period: 'Feb 2024 – Jul 2025',
    role: 'Content Moderator',
    company: 'Gear Inc',
    desc: 'Moderated content in the Back Office department at Gear Inc. Indonesia (Denpasar, Bali), applying platform policies and quality standards.',
    tags: ['Back Office', 'Content Moderation', 'Policy Compliance', 'Quality Standards'],
  },
  {
    period: 'Sep 2022 – Jan 2024',
    role: 'Web Developer',
    company: 'Freelance',
    desc: 'Built and maintained websites and web applications for clients, covering frontend, backend, database, and deployment.',
    tags: ['Next.js', 'React', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Vercel'],
  },
  {
    period: 'Aug 2020 – Aug 2022',
    role: 'Full-Stack Developer',
    company: 'PT. Appkey',
    desc: 'Developed and maintained web-based applications. Contributed to company profile projects such as Toyota Smile Life, a Toyota Group company in Japan offering senior living, staffing, and life services.',
    tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Material CSS'],
  },
  {
    period: '2019 – 2020',
    role: 'Web Developer',
    company: 'Freelance',
    desc: 'Delivered custom websites and web applications for small business clients, covering requirements, UI implementation, backend, database design, and deployment. Handled client communication and ongoing maintenance.',
    tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
  },
];

const education = {
  year: '2018',
  school: 'STMIK Stikom Bali',
  major: 'Information System',
  gpa: 'GPA 3.31',
};

export default function Experience() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" ref={ref} className="py-32 px-8 md:px-16 bg-[#0d0d0d]">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <div className="section-tag">03 — Experience</div>
        <div className="font-display font-light mb-20"
          style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)', lineHeight: 1.15 }}>
          <div className="flex flex-wrap items-baseline gap-x-[0.25em]">
            <SplitText text="Where I've"
              as="span" className="text-white"
              style={{ fontSize: 'inherit', fontFamily: 'var(--font-display)', fontWeight: 300 }}
              delay={0.1} stagger={0.07} />
            <SplitText text="built."
              as="span" className="italic text-gold"
              style={{ fontSize: 'inherit', fontFamily: 'var(--font-display)', fontWeight: 300 }}
              delay={0.28} stagger={0.07} />
          </div>
        </div>
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#1e1e1e] to-transparent" />

        <div className="space-y-0">
          {jobs.map((job, i) => (
            <motion.div key={`${job.period}-${job.company}`}
              initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="relative pl-10 md:pl-16 py-10 border-b border-[#1e1e1e] last:border-b-0 group"
            >
              {/* Dot */}
              <motion.div
                className="absolute left-[-4px] top-[2.8rem] w-2 h-2 rounded-full border border-gold bg-[#0d0d0d]"
                whileHover={{ scale: 1.8, backgroundColor: '#c9a84c' }}
                transition={{ duration: 0.2 }}
              />

              <div className="grid md:grid-cols-[180px_1fr] gap-6 md:gap-10">
                <div>
                  <div className="font-mono text-[0.65rem] tracking-[0.12em] text-gold mb-1">{job.period}</div>
                  <div className="font-mono text-[0.6rem] tracking-[0.08em] text-soft uppercase">{job.role}</div>
                </div>
                <div>
                  <motion.div 
                    className="font-display text-3xl font-light text-white mb-3"
                    whileHover={{ x: 6, color: '#e8c97a' }}
                    transition={{ duration: 0.25 }}
                  >
                    {job.company}
                  </motion.div>
                  <p className="text-soft text-sm leading-[1.85] mb-4 max-w-2xl">{job.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map(t => (
                      <span key={t} className="font-mono text-[0.55rem] tracking-[0.1em] px-2 py-0.5 border border-[#1e1e1e] text-[#555]">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-20 pt-10 border-t border-[#1e1e1e] grid md:grid-cols-[180px_1fr] gap-6 md:gap-10 pl-10 md:pl-16"
      >
        <div>
          <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-gold mb-1">Education</div>
          <div className="font-mono text-[0.65rem] tracking-[0.12em] text-soft">{education.year}</div>
        </div>
        <div>
          <div className="font-display text-2xl font-light text-white mb-1">{education.school}</div>
          <div className="font-mono text-[0.65rem] tracking-[0.1em] text-soft uppercase">
            {education.major} · {education.gpa}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
