'use client';

import { useEffect, useRef, useState } from 'react';

const MARQUEE_ITEMS = [
  'UI/UX Design', '•', 'Web Development', '•', 'Branding', '•',
  'Digital Marketing', '•', 'Motion Design', '•', 'Strategy', '•',
];

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  /* Animated dot grid on canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let animId: number;
    let tick = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.floor(canvas.width / 40);
      const rows = Math.floor(canvas.height / 40);
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const wave = Math.sin((i + j) * 0.4 + tick * 0.02) * 0.5 + 0.5;
          const alpha = 0.04 + wave * 0.12;
          ctx.beginPath();
          ctx.arc(i * 40, j * 40, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(203,255,77,${alpha})`;
          ctx.fill();
        }
      }
      tick++;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col"
      style={{ background: '#0A0A0A' }}
    >
      {/* Animated canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.8 }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 70% 40%, rgba(203,255,77,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Vertical accent line */}
      <div
        className="absolute top-0 right-24 w-px h-48 hidden lg:block"
        style={{ background: 'linear-gradient(to bottom, #CBFF4D, transparent)' }}
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-16">
        <div className="grid lg:grid-cols-[1fr_420px] gap-20 items-center">

          {/* Left: Typography */}
          <div>
            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-3 mb-8 transition-all duration-700"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(16px)',
              }}
            >
              <span className="w-8 h-px bg-lime-400" />
              <span className="text-xs font-body tracking-[0.2em] uppercase text-lime-400">
                Creative Studio — Est. 2024
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display leading-[0.92] mb-6 text-white transition-all duration-700 delay-100"
              style={{
                fontSize: 'clamp(3.5rem, 8vw, 7rem)',
                fontWeight: 900,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
              }}
            >
              We craft
              <span className="block italic text-lime-400">digital</span>
              experiences.
            </h1>

            {/* Tagline */}
            <p
              className="font-body text-lg mb-10 max-w-md transition-all duration-700 delay-200"
              style={{
                color: 'rgba(245,245,240,0.55)',
                fontWeight: 300,
                lineHeight: 1.7,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              FORMA is a design-led studio building brands, interfaces, and
              digital products that move — and actually mean something.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 transition-all duration-700 delay-300"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(16px)',
              }}
            >
              <a
                href="#portfolio"
                className="inline-flex items-center gap-3 px-7 py-3.5 font-body font-medium text-sm bg-lime-400 text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-500"
              >
                View Our Work
                <span>→</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 font-body font-medium text-sm border border-white/20 text-white/70 transition-all duration-300 hover:border-white/50 hover:text-white"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right: Stats */}
          <div
            className="hidden lg:flex flex-col gap-px transition-all duration-1000 delay-500 ml-8"
            style={{ opacity: visible ? 1 : 0 }}
          >
            <div
              className="p-8"
              style={{
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.02)',
              }}
            >
              <div className="font-display text-7xl font-bold mb-2 text-lime-400">120+</div>
              <div className="font-body text-sm text-white/40">Projects shipped globally</div>
            </div>
            <div className="grid grid-cols-2 gap-px">
              <div
                className="p-8"
                style={{
                  border: '1px solid rgba(255,255,255,0.07)',
                  background: 'rgba(255,255,255,0.02)',
                }}
              >
                <div className="font-display text-4xl font-bold mb-2 text-white">4+</div>
                <div className="font-body text-xs text-white/40">Years building digital</div>
              </div>
              <div
                className="p-8"
                style={{
                  border: '1px solid rgba(255,255,255,0.07)',
                  background: 'rgba(255,255,255,0.02)',
                }}
              >
                <div className="font-display text-4xl font-bold mb-2 text-white">98%</div>
                <div className="font-body text-xs text-white/40">Client satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div
        className="relative z-10 overflow-hidden py-4"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div
          className="flex gap-12 whitespace-nowrap animate-marquee"
          style={{ width: 'max-content' }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="font-body text-sm font-medium"
              style={{
                color: item === '•' ? '#CBFF4D' : 'rgba(245,245,240,0.35)',
                letterSpacing: '0.1em',
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
