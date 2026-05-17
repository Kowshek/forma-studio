'use client';

import { useEffect, useRef, useState } from 'react';

const projects = [
  {
    id: '01', title: 'Arceo Finance', category: 'UI/UX · Web App',
    color: '#0f1a0f', accent: '#CBFF4D',
    desc: 'Dashboard redesign that cut user drop-off by 40%.',
  },
  {
    id: '02', title: 'Nox Collective', category: 'Branding · Identity',
    color: '#0f0f1a', accent: '#8B7FF5',
    desc: 'Full brand identity for a global music collective.',
  },
  {
    id: '03', title: 'Pulse Health', category: 'Product Design · Mobile',
    color: '#1a0f0f', accent: '#FF6B6B',
    desc: 'Health tracking app with 50k+ active users.',
  },
  {
    id: '04', title: 'Terra Commerce', category: 'E-commerce · Dev',
    color: '#0f1a1a', accent: '#4ECDC4',
    desc: 'Custom storefront driving $2M+ in annual revenue.',
  },
  {
    id: '05', title: 'Lumen Magazine', category: 'Editorial · Web',
    color: '#17101f', accent: '#F7D794',
    desc: 'Digital magazine platform with 200k monthly readers.',
  },
  {
    id: '06', title: 'Velo Agency', category: 'Branding · Digital',
    color: '#1a1a0f', accent: '#A8E6CF',
    desc: 'End-to-end digital presence for a Berlin agency.',
  },
];

function ProjectVisual({ accent }: { accent: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 160 100" fill="none" className="w-4/5 h-4/5 opacity-60">
        <rect x="10" y="10" width="60" height="40" stroke={accent} strokeWidth="1" rx="2" />
        <rect x="90" y="10" width="60" height="18" stroke={accent} strokeWidth="1" rx="2" />
        <rect x="90" y="34" width="60" height="16" stroke="rgba(255,255,255,0.2)" strokeWidth="1" rx="2" />
        <circle cx="40" cy="68" r="14" stroke={accent} strokeWidth="1" />
        <circle cx="40" cy="68" r="6" fill={accent} opacity="0.2" />
        <line x1="80" y1="68" x2="150" y2="68" stroke={accent} strokeWidth="1" />
        <line x1="80" y1="78" x2="130" y2="78" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      </svg>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  tall = false,
  wide = false,
}: {
  project: typeof projects[0];
  index: number;
  tall?: boolean;
  wide?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden cursor-pointer ${tall ? 'row-span-2' : ''} ${wide ? 'col-span-2' : ''}`}
      style={{
        background: project.color,
        border: '1px solid rgba(255,255,255,0.06)',
        minHeight: tall ? '360px' : '170px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${index * 0.09}s, transform 0.6s ease ${index * 0.09}s`,
      }}
    >
      {/* Visual */}
      <div
        className="absolute inset-0 transition-transform duration-500"
        style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
      >
        <ProjectVisual accent={project.accent} />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-5 transition-all duration-400"
        style={{
          background: hovered
            ? 'linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.5) 55%, transparent 100%)'
            : 'linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 65%)',
        }}
      >
        <div
          style={{
            transform: hovered ? 'translateY(0)' : 'translateY(6px)',
            transition: 'transform 0.35s ease',
          }}
        >
          <span
            className="block text-xs font-body mb-1 tracking-widest uppercase transition-opacity duration-300"
            style={{ color: project.accent, opacity: hovered ? 1 : 0 }}
          >
            {project.category}
          </span>
          <h3 className="font-display text-lg font-bold text-white">
            {project.title}
          </h3>
          <p
            className="font-body text-xs mt-1 transition-all duration-300"
            style={{
              color: 'rgba(245,245,240,0.55)',
              opacity: hovered ? 1 : 0,
              maxHeight: hovered ? '40px' : '0',
              overflow: 'hidden',
            }}
          >
            {project.desc}
          </p>
        </div>

        {/* Arrow badge */}
        <div
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-xs font-bold transition-all duration-300"
          style={{
            background: project.accent,
            color: '#0A0A0A',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'scale(1)' : 'scale(0.6)',
          }}
        >
          ↗
        </div>

        {/* Project number */}
        <div
          className="absolute top-4 right-4 font-mono text-xs transition-opacity duration-300"
          style={{ color: 'rgba(255,255,255,0.2)', opacity: hovered ? 0 : 1 }}
        >
          {project.id}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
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
    <section id="portfolio" className="py-28 md:py-36" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div
          ref={titleRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div
              className="flex items-center gap-3 mb-4 transition-all duration-500"
              style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? 'none' : 'translateY(12px)' }}
            >
              <span className="w-6 h-px bg-lime-400" />
              <span className="text-xs font-body tracking-[0.2em] uppercase text-lime-400">
                Selected Work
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
              Work that
              <br />
              <span style={{ color: 'rgba(245,245,240,0.35)' }}>actually ships.</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="self-start md:self-end font-body text-sm text-white/40 transition-colors duration-200 hover:text-lime-400"
          >
            Start a project →
          </a>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 auto-rows-auto">
          {/* Tall featured */}
          <div className="sm:row-span-2">
            <ProjectCard project={projects[0]} index={0} tall />
          </div>
          {/* 4 normal */}
          <ProjectCard project={projects[1]} index={1} />
          <ProjectCard project={projects[2]} index={2} />
          <ProjectCard project={projects[3]} index={3} />
          <ProjectCard project={projects[4]} index={4} />
          {/* Wide bottom */}
          <div className="sm:col-span-2 md:col-span-1">
            <ProjectCard project={projects[5]} index={5} />
          </div>
        </div>
      </div>
    </section>
  );
}
