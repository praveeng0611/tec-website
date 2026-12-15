'use client';
import { useEffect, useRef, useState } from 'react';

export function SampleBadge({ className = '' }) {
  return <span className={`tec-sample ${className}`}>Sample</span>;
}

/* Fade/slide in when scrolled into view */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <Tag ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`tec-reveal ${on ? 'in' : ''} ${className}`}>{children}</Tag>;
}

/* Animated number: 240+, 1,200 etc. */
export function Counter({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { setV(to); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / duration); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{v.toLocaleString('en-IN')}{suffix}</span>;
}

/* Background image that drifts slower than the page */
export function ParallaxBg({ src, className = '', strength = 0.18, children }) {
  const ref = useRef(null); const img = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const r = ref.current?.getBoundingClientRect(); if (!r || !img.current) return;
      img.current.style.transform = `translate3d(0, ${(-r.top * strength).toFixed(1)}px, 0) scale(1.15)`; }); };
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [strength]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <img ref={img} src={src} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover will-change-transform" style={{ transform: 'scale(1.15)' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-tec-navy via-tec-navy/85 to-tec-navy/40" />
      <span className="tec-sample !left-auto !right-3 !top-3">Sample image</span>
      <div className="relative">{children}</div>
    </div>
  );
}
