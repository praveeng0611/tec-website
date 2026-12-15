'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, Newspaper, Linkedin, Youtube, Instagram, Facebook, Twitter, ExternalLink, Rss } from 'lucide-react';
import { NEWS, NEWS_CATEGORIES, MILESTONES, CHANNELS, SOURCES, TOPICS } from './newsData';

const ICONS = { LinkedIn: Linkedin, YouTube: Youtube, Instagram, Facebook, 'X (Twitter)': Twitter };
const CAT_TONE = {
  Industry: 'bg-sky-500/10 text-sky-600 dark:text-sky-300',
  Technology: 'bg-violet-500/10 text-violet-600 dark:text-violet-300',
  Market: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  'Policy & Safety': 'bg-amber-500/10 text-amber-600 dark:text-amber-300',
  Materials: 'bg-rose-500/10 text-rose-600 dark:text-rose-300',
};

export default function NewsExplorer() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const items = useMemo(() => [...NEWS].sort((a, b) => b.date.localeCompare(a.date)), []);
  const shown = items.filter((n) => (cat === 'All' || n.cat === cat) && (!q.trim() || `${n.title} ${n.summary} ${n.source}`.toLowerCase().includes(q.trim().toLowerCase())));
  const featured = cat === 'All' && !q.trim() ? items.find((n) => n.featured) : null;
  const grid = featured ? shown.filter((n) => n.id !== featured.id) : shown;

  const Badge = ({ n }) => (
    <div className="flex items-center gap-2 text-[11px]">
      <span className={`px-2.5 py-1 rounded-full font-bold tracking-wide ${CAT_TONE[n.cat]}`}>{n.cat}</span>
      <span className="text-gray-400">{n.source}</span><span className="text-gray-300">•</span><span className="text-gray-400">{n.label}</span>
    </div>
  );

  return (
    <div className="pt-16 bg-white dark:bg-tec-dark-bg min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-tec-navy via-tec-blue to-tec-navy dark:from-tec-dark-bg dark:via-[#0F2547] dark:to-tec-dark-bg py-16">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-8 left-10 w-72 h-72 rounded-full border border-tec-cyan" />
          <div className="absolute bottom-0 right-20 w-48 h-48 rounded-full border border-tec-cyan" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <div className="tec-tag mb-4 inline-flex">Newsroom</div>
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4">News &amp; <span className="text-tec-cyan">Insights</span></h1>
            <p className="text-blue-200/75 max-w-xl leading-relaxed">What is moving the automotive supply chain: hot stamping, lightweighting, sunroof systems, auto steel, vehicle safety and the wider component industry. We follow it closely so our customers do not have to.</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {TOPICS.map((t) => (<button key={t} onClick={() => { setQ(t); setCat('All'); }} className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/10 border border-white/15 text-blue-100 hover:bg-tec-cyan hover:text-white transition">{t}</button>))}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-tec-cyan mb-3"><Rss className="w-4 h-4" /> Sources we follow</div>
            <div className="flex flex-wrap gap-2">
              {SOURCES.map((s) => (<a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-white bg-white/10 hover:bg-white/20 transition">{s.name}<ExternalLink className="w-3 h-3 opacity-60" /></a>))}
            </div>
            <p className="text-[11px] text-blue-200/60 mt-4 leading-relaxed">Summaries are written by our team. Each item links to the original publisher.</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* controls */}
        <div className="flex flex-wrap gap-3 items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {NEWS_CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${cat === c ? 'bg-tec-blue text-white border-tec-blue shadow' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-tec-cyan'}`}>{c}</button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search news" aria-label="Search news" className="w-full rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-tec-dark-card pl-10 pr-4 py-2.5 text-sm text-tec-navy dark:text-gray-100 outline-none focus:border-tec-cyan focus:ring-2 focus:ring-tec-cyan/20" />
          </div>
        </div>

        {/* featured */}
        {featured && (
          <a href={featured.url} target="_blank" rel="noopener noreferrer" className="group block rounded-3xl overflow-hidden bg-gradient-to-br from-tec-navy to-tec-blue p-8 sm:p-10 mb-8 hover:shadow-2xl transition-all">
            <div className="flex items-center gap-2 text-[11px] mb-4">
              <span className="px-2.5 py-1 rounded-full font-bold tracking-wide bg-tec-cyan text-tec-navy">Featured</span>
              <span className="text-blue-200/70">{featured.source} • {featured.label}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug mb-4 max-w-3xl group-hover:text-tec-cyan transition-colors">{featured.title}</h2>
            <p className="text-blue-100/80 text-sm leading-relaxed max-w-3xl mb-5">{featured.summary}</p>
            <div className="rounded-xl bg-white/10 border border-white/10 p-4 max-w-3xl mb-5"><span className="text-[11px] font-bold tracking-[0.18em] uppercase text-tec-cyan">Why it matters to TEC</span><p className="text-blue-100/90 text-sm mt-1">{featured.why}</p></div>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-tec-cyan">Read at {featured.source} <ArrowUpRight className="w-4 h-4" /></span>
          </a>
        )}

        {/* grid */}
        {grid.length === 0 && !featured ? (
          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
            <Newspaper className="w-10 h-10 text-tec-cyan/60 mx-auto mb-3" />
            <div className="font-bold text-tec-navy dark:text-white mb-1">No stories match</div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Try another topic or clear the search.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {grid.map((n) => (
              <article key={n.id} className="group flex flex-col rounded-2xl border border-tec-blue/10 dark:border-tec-cyan/10 bg-white dark:bg-tec-dark-card p-6 hover:border-tec-cyan/50 hover:-translate-y-1 hover:shadow-xl transition-all">
                <Badge n={n} />
                <h3 className="font-bold text-tec-navy dark:text-white text-[17px] leading-snug mt-3 mb-3">{n.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">{n.summary}</p>
                <div className="mt-auto">
                  <div className="rounded-xl bg-tec-light dark:bg-tec-dark-bg p-3 mb-4"><span className="text-[10px] font-bold tracking-[0.18em] uppercase text-tec-cyan">Why it matters to TEC</span><p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">{n.why}</p></div>
                  <a href={n.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-tec-blue dark:text-tec-cyan hover:underline">Read at {n.source} <ArrowUpRight className="w-3.5 h-3.5" /></a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* milestones */}
        <section className="mt-16">
          <div className="mb-6"><div className="tec-tag mb-3 inline-flex">From TEC</div><h2 className="text-2xl lg:text-3xl font-black text-tec-navy dark:text-white">Our journey so far</h2></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MILESTONES.map((m) => (
              <div key={m.year} className="relative rounded-2xl border border-tec-blue/10 dark:border-tec-cyan/10 bg-tec-light dark:bg-tec-dark-card p-5">
                <div className="text-3xl font-black text-tec-cyan mb-2">{m.year}</div>
                <div className="font-bold text-sm text-tec-navy dark:text-white mb-1">{m.title}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/about" className="inline-flex items-center gap-1 mt-5 text-sm font-bold text-tec-blue dark:text-tec-cyan hover:underline">Read our full story <ArrowUpRight className="w-4 h-4" /></Link>
        </section>

        {/* social */}
        <section className="mt-16">
          <div className="mb-6"><div className="tec-tag mb-3 inline-flex">Follow TEC</div><h2 className="text-2xl lg:text-3xl font-black text-tec-navy dark:text-white">Our channels</h2><p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Company posts, plant stories and industry links live on our social channels.</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CHANNELS.map((c) => { const Icon = ICONS[c.name] || Rss; return (
              <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-tec-blue/10 dark:border-tec-cyan/10 bg-white dark:bg-tec-dark-card p-5 hover:border-tec-cyan/60 hover:-translate-y-1 hover:shadow-lg transition-all">
                <span className="w-11 h-11 rounded-xl bg-tec-cyan/10 text-tec-blue dark:text-tec-cyan flex items-center justify-center mb-3 group-hover:bg-tec-cyan group-hover:text-white transition-colors"><Icon className="w-5 h-5" /></span>
                <div className="font-bold text-sm text-tec-navy dark:text-white">{c.name}</div>
                <div className="text-xs text-tec-cyan mb-1">{c.handle}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{c.desc}</p>
              </a>
            ); })}
          </div>
        </section>

        <div className="mt-16 rounded-3xl bg-gradient-to-br from-tec-navy to-tec-blue p-8 sm:p-10 text-center">
          <h2 className="text-2xl font-black text-white mb-2">Press &amp; media enquiries</h2>
          <p className="text-blue-200/80 text-sm mb-6 max-w-lg mx-auto">For interviews, press kits or partnership announcements, write to our team.</p>
          <a href="mailto:info@tadpoletec.com?subject=Media%20Enquiry" className="tec-btn-primary text-xs tracking-widest !bg-white !text-tec-navy hover:!bg-tec-cyan hover:!text-white inline-flex">EMAIL THE TEAM</a>
        </div>
      </div>
    </div>
  );
}
