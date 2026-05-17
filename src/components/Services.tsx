'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface Service {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  icon: ReactNode;
}

const services: Service[] = [
  {
    num: '01',
    title: 'UI/UX Design',
    desc: 'Research-backed interfaces that feel effortless. We map every user journey, stress-test every interaction, and ship experiences people actually want to use.',
    tags: ['Figma', 'Prototyping', 'User Research', 'Motion'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" stroke="#CBFF4D" strokeWidth="1.5" />
        <rect x="18" y="2" width="12" height="12" rx="6" stroke="#CBFF4D" strokeWidth="1.5" />
        <rect x="2" y="18" width="12" height="12" rx="6" stroke="rgba(245,245,240,0.3)" strokeWidth="1.5" />
        <rect x="18" y="18" width="12" height="12" stroke="rgba(245,245,240,0.3)" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Web Development',
    desc: 'Fast, scalable, and built to last. We use modern stacks — Next.js, TypeScript, and edge-ready infrastructure — to ship products that perform.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <polyline points="10,20 4,16 10,12" stroke="#CBFF4D" strokeWidth="1.5" strokeLinecap="round" />
        <polyline points="22,20 28,16 22,12" stroke="#CBFF4D" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="19" y1="8" x2="13" y2="24" stroke="rgba(245,245,240,0.4)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Branding',
    desc: 'Identity systems that don\'t beg for attention — they command it. From logo mark to brand guidelines, we build visual languages that last decades.',
    tags: ['Identity', 'Typography', 'Color Systems', 'Guidelines'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="12" stroke="#CBFF4D" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="5" fill="#CBFF4D" opacity="0.15" />
        <line x1="16" y1="4" x2="16" y2="8" stroke="#CBFF4D" strokeWidth="1.5" />
        <line x1="16" y1="24" x2="16" y2="28" stroke="rgba(245,245,240,0.3)" strokeWidth="1.5" />
        <line x1="4" y1="16" x2="8" y2="16" stroke="rgba(245,245,240,0.3)" strokeWidth="1.5" />
        <line x1="24" y1="16" x2="28" y2="16" stroke="rgba(245,245,240,0.3)" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Digital Marketing',
    desc: 'Data-driven campaigns that convert. We combine sharp creative with performance analytics to grow audiences, drive leads, and maximize ROI.',
    tags: ['SEO', 'Content', 'Paid Media', 'Analytics'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <polyline points="4,24 10,16 16,20 22,10 28,14" stroke="#CBFF4D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28" cy="14" r="2.5" fill="#CBFF4D" />
      </svg>
    ),
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative p-8 cursor-default transition-all duration-500"
      style={{
        border: hovered ? '1px solid rgba(203,255,77,0.3)' : '1px solid rgba(255,255,255,0.07)',
        background: hovered ? 'rgba(203,255,77,0.03)' : 'transparent',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s ease ${index * 0.12}s, border 0.3s, background 0.3s`,
      }}
    >
      {/* Number + icon */}
      <div className="flex items-start justify-between mb-6">
        <span
          className="font-mono text-xs font-medium transition-colors duration-300"
          style={{ color: hovered ? '#CBFF4D' : 'rgba(245,245,240,0.2)' }}
        >
          {service.num}
        </span>
        <div style={{ opacity: hovered ? 1 : 0.4, transition: 'opacity 0.3s' }}>
          {service.icon}
        </div>
      </div>

      <h3 className="font-display text-2xl font-bold mb-4 text-white">
        {service.title}
      </h3>

      <p
        className="font-body text-sm leading-relaxed mb-6"
        style={{ color: 'rgba(245,245,240,0.5)', fontWeight: 300 }}
      >
        {service.desc}
      </p>

      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-body px-2.5 py-1"
            style={{
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(245,245,240,0.4)',
              background: 'rgba(255,255,255,0.02)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Hover arrow */}
      <div
        className="absolute bottom-8 right-8 text-sm font-body text-lime-400 transition-all duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translate(0,0)' : 'translate(-4px, 4px)',
        }}
      >
        →
      </div>
    </div>
  );
}

export default function Services() {
  const titleRef = useRef<HTMLDivElement>(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setTitleVisible(true); },
      { threshold: 0.2 }
    );
    if (titleRef.current) obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" className="py-28 md:py-36" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div
          ref={titleRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div
              className="flex items-center gap-3 mb-4 transition-all duration-500"
              style={{
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? 'none' : 'translateY(12px)',
              }}
            >
              <span className="w-6 h-px bg-lime-400" />
              <span className="text-xs font-body tracking-[0.2em] uppercase text-lime-400">
                What We Do
              </span>
            </div>
            <h2
              className="font-display leading-tight transition-all duration-600"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                fontWeight: 900,
                color: '#F5F5F0',
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? 'none' : 'translateY(16px)',
                transitionDelay: '0.1s',
              }}
            >
              Built for impact,
              <br />
              <span style={{ color: 'rgba(245,245,240,0.35)' }}>designed to last.</span>
            </h2>
          </div>
          <p
            className="font-body text-sm max-w-xs"
            style={{
              color: 'rgba(245,245,240,0.4)',
              fontWeight: 300,
              lineHeight: 1.8,
              opacity: titleVisible ? 1 : 0,
              transition: 'opacity 0.6s ease 0.2s',
            }}
          >
            Four disciplines. One unified vision. We work across the full
            digital spectrum so your brand speaks one language.
          </p>
        </div>

        {/* Grid */}
        <div
          className="grid md:grid-cols-2 gap-px"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          {services.map((s, i) => (
            <ServiceCard key={s.num} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
