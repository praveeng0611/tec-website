'use client';
import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { u, PHOTO } from './media';
import { Reveal, SampleBadge } from './motion';

const SHOTS = [
  { id: PHOTO.floor, plant: 'Chennai', t: 'Press shop floor', h: 'row-span-2' },
  { id: PHOTO.sparks, plant: 'Pune', t: 'Hot stamping and finishing', h: '' },
  { id: PHOTO.biw, plant: 'NCR', t: 'Robotic body-in-white cell', h: 'row-span-2' },
  { id: PHOTO.welding, plant: 'Chennai', t: 'Welding and assembly', h: '' },
  { id: PHOTO.automation, plant: 'Pune', t: 'Automated assembly line', h: 'row-span-2' },
  { id: PHOTO.lab, plant: 'NCR', t: 'Quality and inspection', h: '' },
  { id: PHOTO.shop, plant: 'Chennai', t: 'Machining and tooling', h: '' },
  { id: PHOTO.assembly, plant: 'Pune', t: 'Seat mechanism lines', h: 'row-span-2' },
  { id: PHOTO.blueprint, plant: 'NCR', t: 'Design and engineering', h: '' },
];
const TABS = ['All', 'Chennai', 'Pune', 'NCR'];

export default function PlantGallery() {
  const [tab, setTab] = useState('All');
  const [lb, setLb] = useState(null);
  const list = SHOTS.filter((s) => tab === 'All' || s.plant === tab);
  const step = useCallback((d) => setLb((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (lb === null) return;
    const k = (e) => { if (e.key === 'Escape') setLb(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [lb, step]);

  return (
    <section className="py-20 bg-tec-light dark:bg-tec-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-8">
          <div className="tec-tag mb-3 inline-flex">Inside our plants</div>
          <h2 className="text-3xl lg:text-4xl font-black text-tec-navy dark:text-white mb-3">Chennai, Pune and NCR, up close.</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Browse our plants by location. Images marked Sample are placeholders until real TEC photography is added.</p>
        </Reveal>
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {TABS.map((t) => (<button key={t} onClick={() => { setTab(t); setLb(null); }} className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider transition ${tab === t ? 'bg-tec-blue text-white shadow' : 'bg-white dark:bg-tec-dark-bg text-gray-500 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-tec-cyan'}`}>{t.toUpperCase()}</button>))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[150px] sm:auto-rows-[190px] gap-3 sm:gap-4">
          {list.map((s, i) => (
            <button key={s.id + tab} onClick={() => setLb(i)} className={`tec-photo group text-left ${tab === 'All' ? s.h : ''}`} aria-label={`Open ${s.t}`}>
              <img src={u(s.id, 800)} alt={s.t} loading="lazy" />
              <SampleBadge />
              <div className="absolute z-10 bottom-3 left-4 right-4 text-white">
                <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-tec-cyan">{s.plant}</div>
                <div className="text-sm font-semibold">{s.t}</div>
              </div>
            </button>
          ))}
        </div>

      </div>

      {lb !== null && list[lb] && (
        <div className="fixed inset-0 z-[110] bg-tec-navy/95 backdrop-blur flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={() => setLb(null)}>
          <button onClick={() => setLb(null)} aria-label="Close" className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><X className="w-5 h-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous" className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><ChevronLeft className="w-5 h-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next" className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><ChevronRight className="w-5 h-5" /></button>
          <figure className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={u(list[lb].id, 1600)} alt={list[lb].t} className="w-full max-h-[78vh] object-contain rounded-2xl" />
            <figcaption className="text-white text-center mt-4"><span className="text-tec-cyan text-xs font-bold tracking-widest uppercase mr-2">{list[lb].plant}</span>{list[lb].t} <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full border border-white/30 uppercase tracking-widest">Sample image</span></figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
