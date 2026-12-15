'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { u, PHOTO } from './media';
import { Reveal, SampleBadge } from './motion';

const IMG = {
  'sunroof-guide-rail': PHOTO.car, 'sunroof-sheet-metal': PHOTO.floor, 'biw-sheet-metal': PHOTO.biw,
  'seat-frames': PHOTO.assembly, 'hot-stamping': PHOTO.sparks, 'wire-formed': PHOTO.engine,
  'pipe-bent': PHOTO.belts, coating: PHOTO.wheel, tooling: PHOTO.blueprint,
};

export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {products.map((p, i) => (
        <Reveal key={p.id} delay={(i % 3) * 90}>
          <article className="group tec-photo h-[440px] !rounded-3xl border border-tec-cyan/10">
            <img src={u(IMG[p.id] || PHOTO.floor, 900)} alt={p.title} loading="lazy" />
            <SampleBadge />
            <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white">
              <div className="text-tec-cyan text-[11px] font-bold tracking-[0.16em] uppercase mb-1.5">{p.tag}</div>
              <h3 className="font-bold text-lg leading-snug mb-1">{p.title}</h3>
              <div className="grid transition-all duration-500 [grid-template-rows:0fr] group-hover:[grid-template-rows:1fr] focus-within:[grid-template-rows:1fr]">
                <div className="overflow-hidden">
                  <p className="text-[13px] text-blue-100/85 leading-relaxed mt-2 mb-3 line-clamp-4">{p.desc}</p>
                  <ul className="flex flex-wrap gap-1.5 mb-4">
                    {p.specs.slice(0, 4).map((s) => (<li key={s} className="px-2.5 py-1 rounded-full text-[11px] bg-white/15 border border-white/20 backdrop-blur">{s}</li>))}
                  </ul>
                  <Link href="/contact" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-tec-cyan/90 hover:bg-tec-cyan rounded-full px-4 py-2">Request a quote <ArrowUpRight className="w-4 h-4" /></Link>
                </div>
              </div>
              <div className="text-[11px] text-white/60 mt-2 group-hover:opacity-0 transition-opacity">Hover for specs</div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
