'use client';
import { ShieldCheck, Leaf, HardHat, Truck, Award, BadgeCheck } from 'lucide-react';
import { Counter, Reveal } from './motion';

const STATS = [
  { to: 240, s: '+', l: 'Skilled professionals' },
  { to: 3, s: '', l: 'Plant regions' },
  { to: 1200, s: ' T', l: 'Tandem press line' },
  { to: 1500, s: ' MPa', l: 'Hot stamping strength' },
];
const CERTS = [
  { n: 'IATF 16949', d: 'Automotive quality', i: ShieldCheck },
  { n: 'ISO 9001', d: 'Quality management', i: BadgeCheck },
  { n: 'ISO 14001', d: 'Environment', i: Leaf },
  { n: 'ISO 45001', d: 'Health and safety', i: HardHat },
  { n: 'ISO 28000', d: 'Supply chain security', i: Truck },
  { n: 'EcoVadis', d: 'Sustainability rating', i: Award },
];

export default function TrustStrip() {
  return (
    <section className="py-16 bg-white dark:bg-tec-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {STATS.map((s) => (
            <div key={s.l} className="rounded-2xl p-6 text-center bg-gradient-to-br from-tec-blue to-tec-navy text-white shadow-lg">
              <div className="text-3xl lg:text-4xl font-black text-white"><Counter to={s.to} suffix={s.s} /></div>
              <div className="text-[11px] tracking-wider uppercase text-blue-200/75 mt-1">{s.l}</div>
            </div>))}
        </Reveal>

        <Reveal className="text-center mb-8">
          <div className="tec-tag mb-3 inline-flex">Certified quality</div>
          <h2 className="text-2xl lg:text-3xl font-black text-tec-navy dark:text-white">Standards we are audited against</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {CERTS.map(({ n, d, i: Icon }, k) => (
            <Reveal key={n} delay={k * 70}>
              <div className="h-full rounded-2xl border border-tec-blue/10 dark:border-tec-cyan/15 bg-tec-light dark:bg-tec-dark-card p-5 text-center hover:-translate-y-1 hover:border-tec-cyan/50 hover:shadow-lg transition-all">
                <span className="w-12 h-12 mx-auto rounded-full bg-white dark:bg-tec-dark-bg text-tec-blue dark:text-tec-cyan flex items-center justify-center mb-3 shadow-sm"><Icon className="w-6 h-6" /></span>
                <div className="font-bold text-sm text-tec-navy dark:text-white">{n}</div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{d}</div>
              </div>
            </Reveal>))}
        </div>

        <Reveal className="text-center mb-6">
          <div className="tec-tag mb-3 inline-flex">Our customers</div>
          <h3 className="text-xl font-black text-tec-navy dark:text-white">Trusted by leading vehicle makers</h3>
        </Reveal>
        <Reveal>
          <div className="relative grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <span className="tec-sample !left-1/2 !-translate-x-1/2 !top-[-0.9rem]">Sample logos, add real customers</span>
            {['OEM PARTNER 1', 'OEM PARTNER 2', 'OEM PARTNER 3', 'TIER-1 PARTNER', 'OEM PARTNER 4', 'OEM PARTNER 5'].map((n) => (
              <div key={n} className="h-16 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center text-[11px] font-bold tracking-[0.18em] text-gray-400 grayscale hover:grayscale-0 hover:text-tec-cyan hover:border-tec-cyan transition">{n}</div>))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
