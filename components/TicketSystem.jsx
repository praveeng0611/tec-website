'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ShieldAlert, Truck, Settings, FileText, Hammer, Receipt, MessageCircle, Paperclip, Search, Copy, Check,
  Mail, Phone, Clock, Trash2, Download, ChevronRight, ChevronLeft, AlertTriangle, Ticket, LifeBuoy, ListChecks, Sparkles,
} from 'lucide-react';

const EMAIL = 'info@tadpoletec.com';
const STORE = 'tec-tickets-v1';

const CATEGORIES = [
  { id: 'quality', label: 'Quality concern', icon: ShieldAlert, hint: 'Rejection, defect, dimensional or surface issue' },
  { id: 'delivery', label: 'Delivery & logistics', icon: Truck, hint: 'Schedule, dispatch, shortage or transit damage' },
  { id: 'technical', label: 'Technical query', icon: Settings, hint: 'Drawing, material, process or fitment question' },
  { id: 'rfq', label: 'Quotation / RFQ', icon: FileText, hint: 'New part enquiry, costing or capacity check' },
  { id: 'tooling', label: 'Tooling & fixtures', icon: Hammer, hint: 'Press tools, welding or checking fixtures' },
  { id: 'accounts', label: 'Invoice & accounts', icon: Receipt, hint: 'Invoice, payment or documentation' },
  { id: 'other', label: 'Something else', icon: MessageCircle, hint: 'Anything that does not fit above' },
];
const PRIORITIES = [
  { id: 'low', label: 'Low', tone: 'emerald', desc: 'General question, no deadline' },
  { id: 'normal', label: 'Normal', tone: 'sky', desc: 'Needs attention this week' },
  { id: 'high', label: 'High', tone: 'amber', desc: 'Affecting your schedule' },
  { id: 'critical', label: 'Critical', tone: 'red', desc: 'Line stoppage or safety risk' },
];
const PLANTS = ['Not sure / Any', 'Chennai', 'Pune', 'NCR'];
const STATUSES = ['Prepared', 'Sent to TEC', 'Resolved'];
const TONES = {
  emerald: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30',
  sky: 'bg-sky-500/10 text-sky-600 border-sky-500/30',
  amber: 'bg-amber-500/10 text-amber-600 border-amber-500/30',
  red: 'bg-red-500/10 text-red-600 border-red-500/30',
};
const FAQ = [
  { q: 'How do I request a quotation?', a: 'Choose "Quotation / RFQ", add the part name or number, expected annual volume, material, and attach your drawing when you email the ticket.', k: ['quote', 'quotation', 'rfq', 'price', 'cost', 'enquiry'] },
  { q: 'What materials and strengths can you form?', a: 'Ferrous and non-ferrous metals from 270 MPa to 1200 MPa tensile strength, including hot stamping.', k: ['material', 'strength', 'mpa', 'steel', 'aluminium', 'hot stamping'] },
  { q: 'Which certifications do you hold?', a: 'IATF 16949 and ISO 9001. See the Sustainability page for environmental and safety standards.', k: ['certificate', 'certification', 'iatf', 'iso', 'quality system'] },
  { q: 'Where are your plants?', a: 'Chennai, Pune and NCR. The Find Us page lists addresses and contacts.', k: ['plant', 'location', 'address', 'visit', 'audit'] },
  { q: 'A part was rejected. What should I include?', a: 'Part number, lot or batch, quantity affected, defect description, photos and your inspection report. This lets us start containment quickly.', k: ['reject', 'defect', 'quality', 'complaint', 'ncr', 'rework'] },
  { q: 'How do I report a delivery problem?', a: 'Choose "Delivery & logistics" and include the PO number, expected and actual dates, and quantities affected.', k: ['delivery', 'late', 'shortage', 'dispatch', 'transport', 'po'] },
];

const uid = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `TEC-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${rand}`;
};
const fmt = (iso) => new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const emailBody = (t) => [
  `Ticket ID: ${t.id}`, `Category: ${CATEGORIES.find((c) => c.id === t.category)?.label}`, `Priority: ${PRIORITIES.find((p) => p.id === t.priority)?.label}`,
  `Plant: ${t.plant}`, `Part number: ${t.part || '-'}`, `PO / reference: ${t.ref || '-'}`, '', `Subject: ${t.subject}`, '', t.message, '',
  `Name: ${t.name}`, `Company: ${t.company || '-'}`, `Email: ${t.email}`, `Phone: ${t.phone || '-'}`, '', 'Please attach any drawings, photos or reports to this email.',
].join('\n');
const mailto = (t) => `mailto:${EMAIL}?subject=${encodeURIComponent(`[${t.id}] ${t.subject}`)}&body=${encodeURIComponent(emailBody(t))}`;

const input = 'w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-tec-dark-bg px-4 py-3 text-sm text-tec-navy dark:text-gray-100 placeholder-gray-400 outline-none focus:border-tec-cyan focus:ring-2 focus:ring-tec-cyan/20 transition';
const card = 'rounded-2xl border border-tec-blue/10 dark:border-tec-cyan/10 bg-white dark:bg-tec-dark-card';

function Field({ label, error, children, hint }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">{label}</span>
      {children}
      {hint && !error && <span className="block text-[11px] text-gray-400 mt-1">{hint}</span>}
      {error && <span className="block text-[11px] text-red-500 mt-1">{error}</span>}
    </label>
  );
}

export default function TicketSystem() {
  const [tab, setTab] = useState('new');
  const [step, setStep] = useState(1);
  const [tickets, setTickets] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [created, setCreated] = useState(null);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState('');
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const [faqOpen, setFaqOpen] = useState(null);
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState({ category: '', priority: 'normal', plant: PLANTS[0], part: '', ref: '', subject: '', message: '', name: '', company: '', email: '', phone: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    try { setTickets(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch (e) { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(STORE, JSON.stringify(tickets)); } catch (e) { /* ignore */ }
  }, [tickets, loaded]);

  // self-service suggestions while typing
  const suggestions = useMemo(() => {
    const text = `${form.subject} ${form.message}`.toLowerCase();
    if (text.trim().length < 4) return [];
    return FAQ.map((f) => ({ f, score: f.k.filter((k) => text.includes(k)).length })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 2).map((x) => x.f);
  }, [form.subject, form.message]);

  const validate = (s) => {
    const e = {};
    if (s === 1 && !form.category) e.category = 'Please choose a category to continue.';
    if (s === 2) {
      if (form.subject.trim().length < 5) e.subject = 'Add a short subject (at least 5 characters).';
      if (form.message.trim().length < 20) e.message = 'Please describe the issue in at least 20 characters.';
      if (!form.name.trim()) e.name = 'Your name is required.';
      if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.';
      if (form.phone && !/^[+\d][\d\s-]{6,}$/.test(form.phone)) e.phone = 'Enter a valid phone number.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const next = () => { if (validate(step)) setStep((s) => s + 1); };
  const create = () => {
    const t = { ...form, id: uid(), createdAt: new Date().toISOString(), status: 'Prepared', files: files.map((f) => f.name) };
    setTickets((all) => [t, ...all]);
    setCreated(t);
  };
  const reset = () => { setCreated(null); setStep(1); setFiles([]); setErrors({}); setForm((f) => ({ category: '', priority: 'normal', plant: PLANTS[0], part: '', ref: '', subject: '', message: '', name: f.name, company: f.company, email: f.email, phone: f.phone })); };
  const copy = async (t, key) => { try { await navigator.clipboard.writeText(emailBody(t)); setCopied(key); setTimeout(() => setCopied(''), 1800); } catch (e) { /* ignore */ } };
  const download = (t) => {
    const blob = new Blob([emailBody(t)], { type: 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${t.id}.txt`; a.click(); URL.revokeObjectURL(a.href);
  };
  const setStatus = (id, status) => setTickets((all) => all.map((t) => (t.id === id ? { ...t, status } : t)));
  const remove = (id) => setTickets((all) => all.filter((t) => t.id !== id));

  const shown = tickets.filter((t) => (filter === 'All' || t.status === filter) && (`${t.id} ${t.subject} ${t.part} ${t.ref}`.toLowerCase().includes(q.toLowerCase())));
  const counts = { All: tickets.length, ...Object.fromEntries(STATUSES.map((s) => [s, tickets.filter((t) => t.status === s).length])) };
  const cat = CATEGORIES.find((c) => c.id === form.category);

  const tabs = [
    { id: 'new', label: 'Raise a ticket', icon: Ticket },
    { id: 'mine', label: `My tickets${tickets.length ? ` (${tickets.length})` : ''}`, icon: ListChecks },
    { id: 'help', label: 'Self-help', icon: LifeBuoy },
  ];

  return (
    <div className="pt-16 bg-white dark:bg-tec-dark-bg min-h-screen">
      {/* hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-tec-navy via-tec-blue to-tec-navy dark:from-tec-dark-bg dark:via-[#0F2547] dark:to-tec-dark-bg py-16">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-8 left-10 w-72 h-72 rounded-full border border-tec-cyan" />
          <div className="absolute bottom-0 right-20 w-48 h-48 rounded-full border border-tec-cyan" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
          <div>
            <div className="tec-tag mb-4 inline-flex">Support Centre</div>
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4">Ticket <span className="text-tec-cyan">Support</span></h1>
            <p className="text-blue-200/75 max-w-xl leading-relaxed">Raise a structured request, keep a record of every ticket, and get answers faster. Pick a category, add the details our team needs, and send it in one click.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <button onClick={() => setTab('new')} className="tec-btn-primary text-xs tracking-widest !bg-white !text-tec-navy hover:!bg-tec-cyan hover:!text-white">NEW TICKET</button>
              <a href="/contact" className="tec-btn-outline text-xs tracking-widest !text-white !border-white/40">CONTACT TEAM</a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[{ v: tickets.length, l: 'Your tickets' }, { v: counts['Sent to TEC'], l: 'Sent to TEC' }, { v: counts.Resolved, l: 'Resolved' }].map((s) => (
              <div key={s.l} className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-4 text-center">
                <div className="text-3xl font-black text-white">{s.v}</div>
                <div className="text-[11px] tracking-wider uppercase text-blue-200/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* tabs */}
        <div className="flex flex-wrap gap-2 mb-8 p-1.5 rounded-2xl bg-tec-light dark:bg-tec-dark-card w-fit">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === t.id ? 'bg-white dark:bg-tec-dark-bg text-tec-blue dark:text-tec-cyan shadow' : 'text-gray-500 dark:text-gray-400 hover:text-tec-navy dark:hover:text-white'}`}>
              <t.icon className="w-4 h-4" />{t.label}
            </button>
          ))}
        </div>

        {/* ───────── NEW TICKET ───────── */}
        {tab === 'new' && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
            <div className={`${card} p-6 sm:p-8`}>
              {created ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-5"><Check className="w-8 h-8" /></div>
                  <h2 className="text-2xl font-black text-tec-navy dark:text-white mb-2">Ticket prepared</h2>
                  <div className="inline-block font-mono text-lg font-bold text-tec-cyan bg-tec-cyan/10 rounded-xl px-4 py-2 mb-4">{created.id}</div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">Your ticket is saved in this browser. To deliver it to our team, send it by email. Your email app opens with everything filled in, so just attach any drawings or photos.</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a href={mailto(created)} onClick={() => setStatus(created.id, 'Sent to TEC')} className="tec-btn-primary text-xs tracking-widest"><Mail className="w-4 h-4" /> SEND VIA EMAIL</a>
                    <button onClick={() => copy(created, 'c')} className="tec-btn-outline text-xs tracking-widest">{copied === 'c' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied === 'c' ? 'COPIED' : 'COPY SUMMARY'}</button>
                    <button onClick={() => download(created)} className="tec-btn-outline text-xs tracking-widest"><Download className="w-4 h-4" /> DOWNLOAD</button>
                  </div>
                  <div className="flex justify-center gap-6 mt-7 text-sm">
                    <button onClick={reset} className="text-tec-cyan font-semibold hover:underline">Raise another ticket</button>
                    <button onClick={() => setTab('mine')} className="text-gray-500 hover:text-tec-cyan font-semibold">View my tickets</button>
                  </div>
                </div>
              ) : (
                <>
                  {/* stepper */}
                  <ol className="flex items-center gap-2 mb-8">
                    {['Category', 'Details', 'Review'].map((l, i) => {
                      const n = i + 1; const done = step > n; const on = step === n;
                      return (
                        <li key={l} className="flex items-center gap-2 flex-1 last:flex-none">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${done ? 'bg-tec-cyan text-white' : on ? 'bg-tec-blue text-white ring-4 ring-tec-cyan/25' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>{done ? <Check className="w-4 h-4" /> : n}</span>
                          <span className={`text-xs font-semibold hidden sm:block ${on ? 'text-tec-navy dark:text-white' : 'text-gray-400'}`}>{l}</span>
                          {n < 3 && <span className={`h-px flex-1 ${done ? 'bg-tec-cyan' : 'bg-gray-200 dark:bg-gray-700'}`} />}
                        </li>
                      );
                    })}
                  </ol>

                  {step === 1 && (
                    <div>
                      <h2 className="text-xl font-black text-tec-navy dark:text-white mb-1">What do you need help with?</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Choosing the right category routes your request to the right team.</p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {CATEGORIES.map((c) => (
                          <button key={c.id} type="button" onClick={() => { setForm((f) => ({ ...f, category: c.id })); setErrors({}); }}
                            className={`text-left flex gap-3 rounded-2xl border p-4 transition-all ${form.category === c.id ? 'border-tec-cyan bg-tec-cyan/10 shadow-md' : 'border-gray-200 dark:border-gray-700 hover:border-tec-cyan/60'}`}>
                            <span className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${form.category === c.id ? 'bg-tec-cyan text-white' : 'bg-tec-light dark:bg-tec-dark-bg text-tec-blue dark:text-tec-cyan'}`}><c.icon className="w-5 h-5" /></span>
                            <span><span className="block font-bold text-sm text-tec-navy dark:text-white">{c.label}</span><span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">{c.hint}</span></span>
                          </button>
                        ))}
                      </div>
                      {errors.category && <p className="text-xs text-red-500 mt-3">{errors.category}</p>}
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-xl font-black text-tec-navy dark:text-white mb-1">Tell us the details</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Category: <span className="font-semibold text-tec-cyan">{cat?.label}</span> <button onClick={() => setStep(1)} className="underline ml-1">change</button></p>
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-2">Priority</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {PRIORITIES.map((p) => (
                            <button key={p.id} type="button" onClick={() => setForm((f) => ({ ...f, priority: p.id }))}
                              className={`rounded-xl border p-3 text-left transition-all ${form.priority === p.id ? `${TONES[p.tone]} ring-2 ring-offset-0 ring-current/30` : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:border-gray-400'}`}>
                              <span className="block text-sm font-bold">{p.label}</span><span className="block text-[11px] opacity-80 leading-tight mt-0.5">{p.desc}</span>
                            </button>
                          ))}
                        </div>
                        {form.priority === 'critical' && (
                          <div className="mt-3 flex gap-3 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-600 dark:text-red-400">
                            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span>For line stoppages or safety risks, please also phone our team right away using the numbers on the <Link href="/contact" className="underline font-semibold">Contact page</Link>, then send this ticket for the written record.</span>
                          </div>
                        )}
                      </div>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Field label="Plant"><select value={form.plant} onChange={set('plant')} className={input}>{PLANTS.map((p) => <option key={p}>{p}</option>)}</select></Field>
                        <Field label="Part number (optional)"><input value={form.part} onChange={set('part')} className={input} placeholder="e.g. TEC-RL-204" /></Field>
                        <Field label="PO / reference (optional)"><input value={form.ref} onChange={set('ref')} className={input} placeholder="e.g. PO-45872" /></Field>
                      </div>
                      <Field label="Subject" error={errors.subject}><input value={form.subject} onChange={set('subject')} className={input} placeholder="One line summary of the issue" maxLength={120} /></Field>
                      <Field label="Describe the issue" error={errors.message} hint={`${form.message.length}/2000`}>
                        <textarea value={form.message} onChange={set('message')} rows={5} maxLength={2000} className={`${input} resize-y`} placeholder="What happened, when, quantities affected, and what you need from us." />
                      </Field>

                      {suggestions.length > 0 && (
                        <div className="rounded-2xl border border-tec-cyan/30 bg-tec-cyan/5 p-4">
                          <div className="flex items-center gap-2 text-xs font-bold text-tec-cyan uppercase tracking-wider mb-2"><Sparkles className="w-4 h-4" /> Quick answers that may help</div>
                          {suggestions.map((s) => (<div key={s.q} className="mb-2 last:mb-0"><div className="text-sm font-semibold text-tec-navy dark:text-white">{s.q}</div><div className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{s.a}</div></div>))}
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Your name" error={errors.name}><input value={form.name} onChange={set('name')} className={input} /></Field>
                        <Field label="Company (optional)"><input value={form.company} onChange={set('company')} className={input} /></Field>
                        <Field label="Email" error={errors.email}><input type="email" value={form.email} onChange={set('email')} className={input} placeholder="you@company.com" /></Field>
                        <Field label="Phone (optional)" error={errors.phone}><input value={form.phone} onChange={set('phone')} className={input} placeholder="+91 98765 43210" /></Field>
                      </div>

                      <div>
                        <span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">Attachments (optional)</span>
                        <label className="flex items-center gap-3 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 p-4 cursor-pointer hover:border-tec-cyan transition">
                          <Paperclip className="w-5 h-5 text-tec-cyan" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">{files.length ? files.map((f) => f.name).join(', ') : 'Choose drawings, photos or reports'}</span>
                          <input type="file" multiple className="hidden" onChange={(e) => setFiles(Array.from(e.target.files || []))} />
                        </label>
                        <p className="text-[11px] text-gray-400 mt-1">Files are not uploaded here. Attach them in the email that opens when you send the ticket.</p>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h2 className="text-xl font-black text-tec-navy dark:text-white mb-1">Review your ticket</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Check the details, then create the ticket.</p>
                      <div className="rounded-2xl bg-tec-light dark:bg-tec-dark-bg p-5 space-y-3 text-sm">
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded-full bg-tec-cyan/15 text-tec-cyan text-xs font-bold">{cat?.label}</span>
                          <span className={`px-3 py-1 rounded-full border text-xs font-bold ${TONES[PRIORITIES.find((p) => p.id === form.priority).tone]}`}>{PRIORITIES.find((p) => p.id === form.priority).label} priority</span>
                          <span className="px-3 py-1 rounded-full bg-gray-200/60 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-300">{form.plant}</span>
                        </div>
                        <div className="font-bold text-tec-navy dark:text-white text-base">{form.subject}</div>
                        <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">{form.message}</p>
                        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
                          <div>Part: <b>{form.part || '-'}</b></div><div>PO / ref: <b>{form.ref || '-'}</b></div>
                          <div>Name: <b>{form.name}</b></div><div>Company: <b>{form.company || '-'}</b></div>
                          <div>Email: <b>{form.email}</b></div><div>Phone: <b>{form.phone || '-'}</b></div>
                          {files.length > 0 && <div className="sm:col-span-2">Attachments to add in email: <b>{files.map((f) => f.name).join(', ')}</b></div>}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between mt-8">
                    <button onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1} className="flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-tec-cyan disabled:opacity-0"><ChevronLeft className="w-4 h-4" /> Back</button>
                    {step < 3 ? (
                      <button onClick={next} className="tec-btn-primary text-xs tracking-widest">CONTINUE <ChevronRight className="w-4 h-4" /></button>
                    ) : (
                      <button onClick={create} className="tec-btn-primary text-xs tracking-widest">CREATE TICKET <Check className="w-4 h-4" /></button>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* side */}
            <aside className="space-y-4 lg:sticky lg:top-24">
              <div className={`${card} p-5`}>
                <div className="flex items-center gap-2 font-bold text-tec-navy dark:text-white mb-3"><Clock className="w-4 h-4 text-tec-cyan" /> Tips for faster resolution</div>
                <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {['Include part number and PO or lot reference', 'Attach photos, drawings or inspection reports', 'State quantities affected and your deadline', 'Name one point of contact for follow-up'].map((t) => (
                    <li key={t} className="flex gap-2"><Check className="w-3.5 h-3.5 text-tec-cyan flex-shrink-0 mt-0.5" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className={`${card} p-5`}>
                <div className="font-bold text-tec-navy dark:text-white mb-3">Prefer to talk?</div>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 hover:text-tec-cyan mb-2"><Mail className="w-4 h-4 text-tec-cyan" />{EMAIL}</a>
                <Link href="/contact" className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 hover:text-tec-cyan mb-2"><Phone className="w-4 h-4 text-tec-cyan" />Phone numbers on Contact page</Link>
                <Link href="/find-us" className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 hover:text-tec-cyan"><ChevronRight className="w-4 h-4 text-tec-cyan" />Find our plants</Link>
              </div>
            </aside>
          </div>
        )}

        {/* ───────── MY TICKETS ───────── */}
        {tab === 'mine' && (
          <div>
            <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by ID, subject, part or PO" className={`${input} pl-10`} />
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', ...STATUSES].map((s) => (
                  <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${filter === s ? 'bg-tec-blue text-white border-tec-blue' : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:border-tec-cyan'}`}>{s} <span className="opacity-70">{counts[s]}</span></button>
                ))}
              </div>
            </div>
            {shown.length === 0 ? (
              <div className={`${card} p-12 text-center`}>
                <Ticket className="w-10 h-10 text-tec-cyan/60 mx-auto mb-3" />
                <div className="font-bold text-tec-navy dark:text-white mb-1">{tickets.length ? 'No tickets match your search' : 'No tickets yet'}</div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">{tickets.length ? 'Try a different search or filter.' : 'Tickets you create appear here, saved in this browser.'}</p>
                <button onClick={() => setTab('new')} className="tec-btn-primary text-xs tracking-widest">RAISE A TICKET</button>
              </div>
            ) : (
              <div className="space-y-3">
                {shown.map((t) => {
                  const pr = PRIORITIES.find((p) => p.id === t.priority); const c = CATEGORIES.find((x) => x.id === t.category); const isOpen = open === t.id;
                  return (
                    <div key={t.id} className={`${card} overflow-hidden`}>
                      <button onClick={() => setOpen(isOpen ? null : t.id)} className="w-full text-left p-5 flex flex-wrap items-center gap-4">
                        <span className="w-10 h-10 rounded-xl bg-tec-light dark:bg-tec-dark-bg text-tec-blue dark:text-tec-cyan flex items-center justify-center">{c && <c.icon className="w-5 h-5" />}</span>
                        <span className="flex-1 min-w-[200px]">
                          <span className="block font-mono text-xs text-tec-cyan font-bold">{t.id}</span>
                          <span className="block font-bold text-tec-navy dark:text-white">{t.subject}</span>
                          <span className="block text-xs text-gray-400">{fmt(t.createdAt)}</span>
                        </span>
                        <span className={`px-3 py-1 rounded-full border text-xs font-bold ${TONES[pr.tone]}`}>{pr.label}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${t.status === 'Resolved' ? 'bg-emerald-500/15 text-emerald-600' : t.status === 'Sent to TEC' ? 'bg-tec-cyan/15 text-tec-cyan' : 'bg-gray-200/70 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>{t.status}</span>
                        <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-800 pt-4">
                          <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap mb-4">{t.message}</p>
                          <div className="grid sm:grid-cols-3 gap-2 text-xs text-gray-500 dark:text-gray-400 mb-4">
                            <div>Category: <b>{c?.label}</b></div><div>Plant: <b>{t.plant}</b></div><div>Part: <b>{t.part || '-'}</b></div>
                            <div>PO / ref: <b>{t.ref || '-'}</b></div><div>Contact: <b>{t.name}</b></div><div>Email: <b>{t.email}</b></div>
                          </div>
                          {/* status timeline */}
                          <div className="flex items-center gap-2 mb-5">
                            {STATUSES.map((s, i) => { const reached = STATUSES.indexOf(t.status) >= i; return (
                              <button key={s} onClick={() => setStatus(t.id, s)} className="flex items-center gap-2 flex-1 last:flex-none group">
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${reached ? 'bg-tec-cyan text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400'}`}>{reached ? <Check className="w-3.5 h-3.5" /> : i + 1}</span>
                                <span className={`text-xs font-semibold ${reached ? 'text-tec-navy dark:text-white' : 'text-gray-400'}`}>{s}</span>
                                {i < STATUSES.length - 1 && <span className={`h-px flex-1 ${STATUSES.indexOf(t.status) > i ? 'bg-tec-cyan' : 'bg-gray-200 dark:bg-gray-700'}`} />}
                              </button>
                            ); })}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <a href={mailto(t)} onClick={() => setStatus(t.id, 'Sent to TEC')} className="tec-btn-primary text-[11px] tracking-widest !py-2.5"><Mail className="w-3.5 h-3.5" /> SEND / RESEND</a>
                            <button onClick={() => copy(t, t.id)} className="tec-btn-outline text-[11px] tracking-widest !py-2.5">{copied === t.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} COPY</button>
                            <button onClick={() => download(t)} className="tec-btn-outline text-[11px] tracking-widest !py-2.5"><Download className="w-3.5 h-3.5" /> DOWNLOAD</button>
                            <button onClick={() => remove(t.id)} className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:underline"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            <p className="text-[11px] text-gray-400 mt-5">Tickets are stored only in this browser. Status labels are yours to update; our team replies to you by email.</p>
          </div>
        )}

        {/* ───────── SELF HELP ───────── */}
        {tab === 'help' && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-8">
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <div key={f.q} className={`${card} overflow-hidden`}>
                  <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between gap-4 text-left p-5">
                    <span className="font-semibold text-sm text-tec-navy dark:text-white">{f.q}</span>
                    <span className={`text-tec-cyan text-xl leading-none transition-transform ${faqOpen === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {faqOpen === i && <p className="px-5 pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.a}</p>}
                </div>
              ))}
            </div>
            <aside className="space-y-4">
              {[{ h: 'Products & capabilities', d: 'Stamping, welding, coating and more', href: '/products' }, { h: 'Full FAQ', d: 'More questions answered', href: '/faq' }, { h: 'Find our plants', d: 'Chennai, Pune and NCR', href: '/find-us' }, { h: 'Contact the team', d: 'Talk to us directly', href: '/contact' }].map((l) => (
                <Link key={l.h} href={l.href} className={`${card} p-5 flex items-center justify-between hover:border-tec-cyan/50 transition`}>
                  <span><span className="block font-bold text-sm text-tec-navy dark:text-white">{l.h}</span><span className="block text-xs text-gray-500 dark:text-gray-400">{l.d}</span></span>
                  <ChevronRight className="w-4 h-4 text-tec-cyan" />
                </Link>
              ))}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
