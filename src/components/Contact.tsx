'use client';

import { useEffect, useRef, useState } from 'react';

const INFO_ITEMS = [
  { label: 'Email', value: 'hello@formastudio.io' },
  { label: 'Based in', value: 'Mumbai, India · Remote-first' },
  { label: 'Availability', value: 'Open for Q3 2024 projects' },
];

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [focused, setFocused] = useState<string | null>(null);

  const titleRef = useRef<HTMLDivElement>(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setTitleVisible(true); },
      { threshold: 0.15 }
    );
    if (titleRef.current) obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  const validate = (): Partial<FormState> => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Tell us a bit more (20+ chars)';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }
    setErrors({});
    setStatus('submitting');
    setTimeout(() => setStatus('sent'), 1800);
  };

  const inputBase: React.CSSProperties = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    color: '#F5F5F0',
    padding: '12px 0',
    fontSize: '15px',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 300,
    outline: 'none',
    caretColor: '#CBFF4D',
  };

  const borderColor = (field: keyof FormState) =>
    errors[field] ? '#FF6B6B' : focused === field ? '#CBFF4D' : 'rgba(245,245,240,0.15)';

  return (
    <section id="contact" className="py-28 md:py-36" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top gradient line */}
        <div
          className="w-full h-px mb-20"
          style={{ background: 'linear-gradient(to right, #CBFF4D, transparent)' }}
        />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <div ref={titleRef}>
            <div
              className="flex items-center gap-3 mb-6 transition-all duration-500"
              style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? 'none' : 'translateY(12px)' }}
            >
              <span className="w-6 h-px bg-lime-400" />
              <span className="text-xs font-body tracking-[0.2em] uppercase text-lime-400">
                Get In Touch
              </span>
            </div>

            <h2
              className="font-display leading-tight mb-8 transition-all duration-600"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                fontWeight: 900,
                color: '#F5F5F0',
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? 'none' : 'translateY(20px)',
                transitionDelay: '0.1s',
              }}
            >
              Let&apos;s build
              <br />
              <span className="italic text-lime-400">something</span>
              <br />
              remarkable.
            </h2>

            <p
              className="font-body text-sm mb-12 max-w-sm transition-opacity duration-600"
              style={{
                color: 'rgba(245,245,240,0.45)',
                fontWeight: 300,
                lineHeight: 1.9,
                opacity: titleVisible ? 1 : 0,
                transitionDelay: '0.2s',
              }}
            >
              Whether you have a fully-formed brief or just an early idea —
              we&apos;re here to listen. Drop us a message and we&apos;ll come back
              within 24 hours.
            </p>

            <div className="flex flex-col gap-6">
              {INFO_ITEMS.map((item, i) => (
                <div
                  key={item.label}
                  className="flex gap-6 items-start transition-all duration-500"
                  style={{
                    opacity: titleVisible ? 1 : 0,
                    transform: titleVisible ? 'none' : 'translateY(12px)',
                    transitionDelay: `${0.3 + i * 0.08}s`,
                  }}
                >
                  <span
                    className="text-xs font-body tracking-widest uppercase pt-0.5 shrink-0 w-24"
                    style={{ color: 'rgba(245,245,240,0.3)' }}
                  >
                    {item.label}
                  </span>
                  <span className="font-body text-sm" style={{ color: 'rgba(245,245,240,0.7)' }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {status === 'sent' ? (
              <div className="flex flex-col items-start justify-center gap-4" style={{ minHeight: '400px' }}>
                <div
                  className="w-12 h-12 flex items-center justify-center text-lg mb-4 bg-lime-400 text-black"
                >
                  ✓
                </div>
                <h3 className="font-display text-3xl font-bold text-white">
                  Message received.
                </h3>
                <p className="font-body text-sm" style={{ color: 'rgba(245,245,240,0.45)' }}>
                  We&apos;ll be in touch within 24 hours. Keep an eye on your inbox.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
                {/* Name */}
                <div>
                  <label className="block text-xs font-body tracking-widest uppercase mb-3 text-white/35">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Alex Johnson"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputBase, borderBottom: `1px solid ${borderColor('name')}` }}
                  />
                  {errors.name && (
                    <p className="text-xs mt-2 font-body" style={{ color: '#FF6B6B' }}>{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-body tracking-widest uppercase mb-3 text-white/35">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputBase, borderBottom: `1px solid ${borderColor('email')}` }}
                  />
                  {errors.email && (
                    <p className="text-xs mt-2 font-body" style={{ color: '#FF6B6B' }}>{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-body tracking-widest uppercase mb-3 text-white/35">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    rows={5}
                    placeholder="We're looking to redesign our product and need a team that..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputBase, borderBottom: `1px solid ${borderColor('message')}`, resize: 'none', display: 'block' }}
                  />
                  {errors.message && (
                    <p className="text-xs mt-2 font-body" style={{ color: '#FF6B6B' }}>{errors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="self-start inline-flex items-center gap-4 px-8 py-4 font-body font-medium text-sm bg-lime-400 text-black transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-wait"
                >
                  {status === 'submitting' ? (
                    <>
                      <span
                        className="w-4 h-4 border-2 rounded-full animate-spin"
                        style={{ borderColor: '#0A0A0A', borderTopColor: 'transparent' }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>Send Message <span>→</span></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-24 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg text-white">FORMA</span>
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
          </div>
          <p className="font-body text-xs" style={{ color: 'rgba(245,245,240,0.25)' }}>
            © 2024 Forma Studio. Crafted with intent.
          </p>
          <div className="flex gap-6">
            {['Twitter', 'Dribbble', 'LinkedIn'].map((s) => (
              <span
                key={s}
                className="text-xs font-body cursor-pointer text-white/30 transition-colors duration-200 hover:text-lime-400"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
