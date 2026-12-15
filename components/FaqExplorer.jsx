'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, ArrowUpRight, ChevronsDownUp, ChevronsUpDown, MessageCircle } from 'lucide-react';
import { FAQS, FAQ_CATEGORIES } from './faqData';

export default function FaqExplorer() {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(new Set());

  const counts = useMemo(() => {
    const m = { all: FAQS.length };
    FAQ_CATEGORIES.forEach((c) => { m[c.id] = FAQS.filter((f) => f.c === c.id).length; });
    return m;
  }, []);

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return FAQS.map((f, i) => ({ ...f, i })).filter((f) => (cat === 'all' || f.c === cat) && (!t || `${f.q} ${f.a}`.toLowerCase().includes(t)));
  }, [cat, q]);

  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const allOpen = shown.length > 0 && shown.every((f) => open.has(f.i));
  const toggleAll = () => setOpen((s) => { const n = new Set(s); shown.forEach((f) => (allOpen ? n.delete(f.i) : n.add(f.i))); return n; });
  const catLabel = (id) => FAQ_CATEGORIES.find((c) => c.id === id)?.label;

  return (
    <div className="pt-16 bg-white dark:bg-tec-dark-bg min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-tec-navy via-tec-blue to-tec-navy dark:from-tec-dark-bg dark:via-[#0F2547] dark:to-tec-dark-bg py-16">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-8 left-10 w-72 h-72 rounded-full border border-tec-cyan" />
          <div className="absolute bottom-0 right-20 w-48 h-48 rounded-full border border-tec-cyan" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="tec-tag mb-4 inline-flex">Support</div>
          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4">Frequently Asked <span className="text-tec-cyan">Questions</span></h1>
          <p className="text-blue-200/75 max-w-2xl mx-auto mb-8">{FAQS.length} answers about our company, products, hot stamping, quality and how to work with us. Search or browse by topic.</p>
          <div className="relative max-w-xl mx-auto">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, for example: hot stamping, certification, quotation" aria-label="Search FAQs"
              className="w-full rounded-full pl-12 pr-5 py-4 text-sm bg-white text-tec-navy placeholder-gray-400 outline-none shadow-xl focus:ring-4 focus:ring-tec-cyan/30" />
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {[{ id: 'all', label: 'All' }, ...FAQ_CATEGORIES].map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${cat === c.id ? 'bg-tec-blue text-white border-tec-blue shadow' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-tec-cyan'}`}>
              {c.label} <span className="opacity-60 ml-1">{counts[c.id]}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-xs text-gray-500 dark:text-gray-400">{shown.length} {shown.length === 1 ? 'question' : 'questions'}{q ? ` matching "${q}"` : ''}</p>
          {shown.length > 0 && (
            <button onClick={toggleAll} className="flex items-center gap-1.5 text-xs font-semibold text-tec-blue dark:text-tec-cyan hover:underline">
              {allOpen ? <ChevronsDownUp className="w-4 h-4" /> : <ChevronsUpDown className="w-4 h-4" />} {allOpen ? 'Collapse all' : 'Expand all'}
            </button>
          )}
        </div>

        {shown.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
            <MessageCircle className="w-10 h-10 text-tec-cyan/60 mx-auto mb-3" />
            <div className="font-bold text-tec-navy dark:text-white mb-1">No answers found</div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Try different words, or ask our team directly.</p>
            <Link href="/ticket-support" className="tec-btn-primary text-xs tracking-widest inline-flex">ASK A QUESTION</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {shown.map((f) => {
              const isOpen = open.has(f.i);
              return (
                <div key={f.i} className={`rounded-2xl border bg-white dark:bg-tec-dark-card transition-all ${isOpen ? 'border-tec-cyan/50 shadow-md' : 'border-tec-blue/10 dark:border-tec-cyan/10'}`}>
                  <button onClick={() => toggle(f.i)} aria-expanded={isOpen} className="w-full flex items-start justify-between gap-4 text-left p-5">
                    <span>
                      <span className="block text-[10px] font-bold tracking-[0.18em] uppercase text-tec-cyan mb-1">{catLabel(f.c)}</span>
                      <span className="block font-semibold text-tec-navy dark:text-white text-[15px] leading-snug">{f.q}</span>
                    </span>
                    <ChevronDown className={`w-5 h-5 text-tec-cyan flex-shrink-0 mt-1 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 -mt-1">
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{f.a}</p>
                      {f.link && (
                        <Link href={f.link.href} className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-tec-blue dark:text-tec-cyan hover:underline">
                          {f.link.label} <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 rounded-3xl bg-gradient-to-br from-tec-navy to-tec-blue p-8 sm:p-10 text-center">
          <h2 className="text-2xl font-black text-white mb-2">Still have a question?</h2>
          <p className="text-blue-200/80 text-sm mb-6 max-w-lg mx-auto">Our team is happy to help with requirements that are not covered here.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/ticket-support" className="tec-btn-primary text-xs tracking-widest !bg-white !text-tec-navy hover:!bg-tec-cyan hover:!text-white">RAISE A TICKET</Link>
            <Link href="/contact" className="tec-btn-outline text-xs tracking-widest !text-white !border-white/40">CONTACT US</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
