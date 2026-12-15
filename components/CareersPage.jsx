'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Briefcase, GraduationCap, ChevronDown, X, Mail, Paperclip, Bookmark, BookmarkCheck, Check, ArrowRight, Cog, Flame, ShieldCheck, Users, Rocket, Wrench } from 'lucide-react';
import { ROLES, DEPARTMENTS, PLANTS, LEVELS, STATS, TECH, VALUES, STEPS } from './careersData';

const EMAIL = 'info@tadpoletec.com';
const SAVED = 'tec-saved-roles';
const input = 'w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-tec-dark-bg px-4 py-3 text-sm text-tec-navy dark:text-gray-100 placeholder-gray-400 outline-none focus:border-tec-cyan focus:ring-2 focus:ring-tec-cyan/20 transition';
const VALUE_ICONS = [ShieldCheck, Cog, Users, Rocket, Flame, Wrench];

export default function CareersPage() {
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('All');
  const [plant, setPlant] = useState('All');
  const [level, setLevel] = useState('All');
  const [open, setOpen] = useState(null);
  const [apply, setApply] = useState(null); // role or {title:'General application'}
  const [saved, setSaved] = useState([]);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});
  const [f, setF] = useState({ name: '', email: '', phone: '', exp: '', plant: PLANTS[0], note: '' });

  useEffect(() => { try { setSaved(JSON.parse(localStorage.getItem(SAVED) || '[]')); } catch (e) { /* ignore */ } }, []);
  const toggleSave = (id) => setSaved((s) => { const n = s.includes(id) ? s.filter((x) => x !== id) : [...s, id]; try { localStorage.setItem(SAVED, JSON.stringify(n)); } catch (e) { /* ignore */ } return n; });

  const shown = useMemo(() => ROLES.filter((r) =>
    (dept === 'All' || r.dept === dept) && (plant === 'All' || r.plants.includes(plant)) && (level === 'All' || r.level === level) &&
    (!q.trim() || `${r.title} ${r.dept} ${r.tags.join(' ')} ${r.about}`.toLowerCase().includes(q.trim().toLowerCase()))), [q, dept, plant, level]);

  const startApply = (role) => { setApply(role); setSent(false); setErr({}); if (role.plants && !role.plants.includes(f.plant)) setF((x) => ({ ...x, plant: role.plants[0] })); };
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email.';
    setErr(er); if (Object.keys(er).length) return;
    const body = [`Role: ${apply.title}`, `Preferred plant: ${f.plant}`, '', `Name: ${f.name}`, `Email: ${f.email}`, `Phone: ${f.phone || '-'}`, `Experience: ${f.exp || '-'}`, '', f.note || '', '', 'CV attached: please attach your CV to this email.'].join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Career Application: ${apply.title}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const clear = () => { setQ(''); setDept('All'); setPlant('All'); setLevel('All'); };
  const Select = ({ value, set, opts, label }) => (
    <label className="block"><span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)} className={input}>
        <option value="All">{label}: All</option>{opts.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <div className="pt-16 bg-white dark:bg-tec-dark-bg min-h-screen">
      {/* hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-tec-navy via-tec-blue to-tec-navy dark:from-tec-dark-bg dark:via-[#0F2547] dark:to-tec-dark-bg py-20">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-8 left-10 w-80 h-80 rounded-full border border-tec-cyan" />
          <div className="absolute -bottom-10 right-16 w-60 h-60 rounded-full border border-tec-cyan" />
          <div className="absolute top-20 right-1/3 w-24 h-24 rounded-full border border-tec-cyan" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="tec-tag mb-4 inline-flex">Careers at TEC</div>
          <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-5 max-w-3xl">Build the parts that <span className="text-tec-cyan">move the world.</span></h1>
          <p className="text-blue-200/80 max-w-2xl leading-relaxed mb-8">Join a fast-growing automotive component manufacturer. Work on hot stamping, press tools, robotic welding and sunroof systems with real production impact, across Chennai, Pune and NCR.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#openings" className="tec-btn-primary text-xs tracking-widest !bg-white !text-tec-navy hover:!bg-tec-cyan hover:!text-white">EXPLORE ROLES <ArrowRight className="w-4 h-4" /></a>
            <button onClick={() => startApply({ title: 'General application (talent pool)' })} className="tec-btn-outline text-xs tracking-widest !text-white !border-white/40">JOIN THE TALENT POOL</button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-12">
            {STATS.map((s) => (<div key={s.l} className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-5"><div className="text-3xl font-black text-white">{s.v}</div><div className="text-[11px] tracking-wider uppercase text-blue-200/70 mt-1">{s.l}</div></div>))}
          </div>
        </div>
      </section>

      {/* why */}
      <section className="py-16 bg-tec-light dark:bg-tec-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10"><div className="tec-tag mb-3 inline-flex">Why TEC</div><h2 className="text-3xl font-black text-tec-navy dark:text-white">Work that matters. Technology that stretches you.</h2></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((v, i) => { const Icon = VALUE_ICONS[i]; return (
              <div key={v.t} className="rounded-2xl bg-white dark:bg-tec-dark-bg border border-tec-blue/10 dark:border-tec-cyan/10 p-6 hover:border-tec-cyan/50 hover:-translate-y-1 hover:shadow-lg transition-all">
                <span className="w-11 h-11 rounded-xl bg-tec-cyan/10 text-tec-blue dark:text-tec-cyan flex items-center justify-center mb-4"><Icon className="w-5 h-5" /></span>
                <h3 className="font-bold text-tec-navy dark:text-white mb-1">{v.t}</h3><p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{v.d}</p>
              </div>); })}
          </div>
          <div className="mt-10 rounded-2xl bg-white dark:bg-tec-dark-bg border border-tec-blue/10 dark:border-tec-cyan/10 p-6">
            <div className="text-xs font-bold tracking-[0.18em] uppercase text-tec-cyan mb-3">Technology you will work with</div>
            <div className="flex flex-wrap gap-2">{TECH.map((t) => (<span key={t} className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-tec-light dark:bg-tec-dark-card text-tec-navy dark:text-gray-200 border border-tec-blue/10 dark:border-tec-cyan/10">{t}</span>))}</div>
          </div>
        </div>
      </section>

      {/* openings */}
      <section id="openings" className="py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div><div className="tec-tag mb-3 inline-flex">Roles</div><h2 className="text-3xl font-black text-tec-navy dark:text-white">Roles we hire for</h2></div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md">These are the profiles we typically recruit across our plants. Availability varies by plant and time, and we match strong applicants as openings arise.</p>
          </div>

          <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] gap-3 mb-3">
            <div className="relative"><Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search roles, skills, tools" aria-label="Search roles" className={`${input} pl-10`} /></div>
            <Select value={dept} set={setDept} opts={DEPARTMENTS} label="Department" />
            <Select value={plant} set={setPlant} opts={PLANTS} label="Plant" />
            <Select value={level} set={setLevel} opts={LEVELS} label="Level" />
            <button onClick={clear} className="px-4 rounded-xl text-xs font-semibold text-gray-500 hover:text-tec-cyan border border-gray-200 dark:border-gray-700">Clear</button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">{shown.length} {shown.length === 1 ? 'role' : 'roles'}{saved.length ? ` • ${saved.length} saved` : ''}</p>

          {shown.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
              <Briefcase className="w-10 h-10 text-tec-cyan/60 mx-auto mb-3" />
              <div className="font-bold text-tec-navy dark:text-white mb-1">No matching roles</div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Do not see your profile? Join the talent pool and we will reach out when a fit opens.</p>
              <button onClick={() => startApply({ title: 'General application (talent pool)' })} className="tec-btn-primary text-xs tracking-widest">JOIN THE TALENT POOL</button>
            </div>
          ) : (
            <div className="space-y-3">
              {shown.map((r) => {
                const isOpen = open === r.id; const isSaved = saved.includes(r.id);
                return (
                  <div key={r.id} className={`rounded-2xl border bg-white dark:bg-tec-dark-card transition-all ${isOpen ? 'border-tec-cyan/60 shadow-lg' : 'border-tec-blue/10 dark:border-tec-cyan/10 hover:border-tec-cyan/40'}`}>
                    <div className="flex flex-wrap items-center gap-4 p-5">
                      <button onClick={() => setOpen(isOpen ? null : r.id)} aria-expanded={isOpen} className="flex-1 min-w-[260px] text-left flex items-start gap-4">
                        <span className="w-11 h-11 rounded-xl bg-tec-cyan/10 text-tec-blue dark:text-tec-cyan flex items-center justify-center flex-shrink-0">{r.level === 'Graduate / Trainee' ? <GraduationCap className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />}</span>
                        <span>
                          <span className="block text-[10px] font-bold tracking-[0.18em] uppercase text-tec-cyan">{r.dept}</span>
                          <span className="block font-bold text-tec-navy dark:text-white text-[17px] leading-snug">{r.title}</span>
                          <span className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                            <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{r.plants.join(' / ')}</span><span>{r.level}</span><span>{r.exp}</span>
                          </span>
                        </span>
                      </button>
                      <div className="hidden lg:flex flex-wrap gap-1.5 max-w-[260px]">{r.tags.map((t) => (<span key={t} className="px-2.5 py-1 rounded-full text-[11px] bg-tec-light dark:bg-tec-dark-bg text-gray-600 dark:text-gray-300">{t}</span>))}</div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleSave(r.id)} aria-label={isSaved ? 'Unsave role' : 'Save role'} className={`w-10 h-10 rounded-xl border flex items-center justify-center transition ${isSaved ? 'bg-tec-cyan/15 border-tec-cyan text-tec-cyan' : 'border-gray-200 dark:border-gray-700 text-gray-400 hover:text-tec-cyan'}`}>{isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}</button>
                        <button onClick={() => startApply(r)} className="tec-btn-primary text-[11px] tracking-widest !py-2.5">APPLY</button>
                        <button onClick={() => setOpen(isOpen ? null : r.id)} aria-label="Toggle details" className="w-10 h-10 flex items-center justify-center text-tec-cyan"><ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} /></button>
                      </div>
                    </div>
                    {isOpen && (
                      <div className="px-5 pb-6 grid md:grid-cols-2 gap-6 border-t border-gray-100 dark:border-gray-800 pt-5">
                        <div className="md:col-span-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{r.about}</div>
                        <div><div className="text-xs font-bold tracking-[0.16em] uppercase text-tec-cyan mb-2">What you will do</div><ul className="space-y-2">{r.does.map((d) => (<li key={d} className="flex gap-2 text-sm text-gray-600 dark:text-gray-300"><Check className="w-4 h-4 text-tec-cyan flex-shrink-0 mt-0.5" />{d}</li>))}</ul></div>
                        <div><div className="text-xs font-bold tracking-[0.16em] uppercase text-tec-cyan mb-2">What we look for</div><ul className="space-y-2">{r.needs.map((d) => (<li key={d} className="flex gap-2 text-sm text-gray-600 dark:text-gray-300"><Check className="w-4 h-4 text-tec-cyan flex-shrink-0 mt-0.5" />{d}</li>))}</ul></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* talent pool */}
          <div className="mt-8 rounded-3xl bg-gradient-to-br from-tec-navy to-tec-blue p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6">
            <div><h3 className="text-2xl font-black text-white mb-1">Do not see your role?</h3><p className="text-blue-200/80 text-sm max-w-xl">Tell us about your skills and preferred plant. We keep strong profiles in our talent pool and reach out when a matching position opens.</p></div>
            <button onClick={() => startApply({ title: 'General application (talent pool)' })} className="tec-btn-primary text-xs tracking-widest !bg-white !text-tec-navy hover:!bg-tec-cyan hover:!text-white">JOIN THE TALENT POOL</button>
          </div>
        </div>
      </section>

      {/* process */}
      <section className="py-16 bg-tec-light dark:bg-tec-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10"><div className="tec-tag mb-3 inline-flex">Hiring</div><h2 className="text-3xl font-black text-tec-navy dark:text-white">What to expect</h2></div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative rounded-2xl bg-white dark:bg-tec-dark-bg border border-tec-blue/10 dark:border-tec-cyan/10 p-6">
                <span className="w-9 h-9 rounded-full bg-tec-blue text-white text-sm font-bold flex items-center justify-center mb-3 ring-4 ring-tec-cyan/20">{i + 1}</span>
                <div className="font-bold text-tec-navy dark:text-white mb-1">{s.t}</div><p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{s.d}</p>
              </li>))}
          </ol>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">Questions? See our <Link href="/faq" className="text-tec-cyan font-semibold hover:underline">FAQ</Link>, or write to <a href={`mailto:${EMAIL}`} className="text-tec-cyan font-semibold hover:underline">{EMAIL}</a>.</p>
        </div>
      </section>

      {/* apply modal */}
      {apply && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-tec-navy/70 backdrop-blur-sm" onClick={() => setApply(null)} />
          <div className="relative w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-tec-dark-card p-6 sm:p-8 shadow-2xl">
            <button onClick={() => setApply(null)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full bg-tec-light dark:bg-tec-dark-bg flex items-center justify-center text-gray-500 hover:text-tec-cyan"><X className="w-4 h-4" /></button>
            {sent ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-4"><Check className="w-8 h-8" /></div>
                <h3 className="text-xl font-black text-tec-navy dark:text-white mb-2">Almost there</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-5">Your email app has opened with your details filled in. Attach your CV and press send to complete your application for <b>{apply.title}</b>.</p>
                <button onClick={() => setApply(null)} className="tec-btn-primary text-xs tracking-widest">DONE</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-tec-cyan mb-1">Apply</div>
                <h3 className="text-xl font-black text-tec-navy dark:text-white mb-5 pr-10">{apply.title}</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block"><span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">Full name</span><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={input} />{err.name && <span className="text-[11px] text-red-500">{err.name}</span>}</label>
                  <label className="block"><span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">Email</span><input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={input} />{err.email && <span className="text-[11px] text-red-500">{err.email}</span>}</label>
                  <label className="block"><span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">Phone (optional)</span><input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={input} /></label>
                  <label className="block"><span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">Experience</span><input value={f.exp} onChange={(e) => setF({ ...f, exp: e.target.value })} placeholder="e.g. 4 years, stamping" className={input} /></label>
                  <label className="block sm:col-span-2"><span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">Preferred plant</span><select value={f.plant} onChange={(e) => setF({ ...f, plant: e.target.value })} className={input}>{PLANTS.map((p) => <option key={p}>{p}</option>)}</select></label>
                  <label className="block sm:col-span-2"><span className="block text-xs font-semibold text-tec-navy dark:text-gray-200 mb-1.5">Note (optional)</span><textarea value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} rows={3} className={`${input} resize-y`} placeholder="Skills, tools and anything you want us to know" /></label>
                </div>
                <p className="flex items-center gap-2 text-[11px] text-gray-400 mt-3"><Paperclip className="w-3.5 h-3.5" /> You will attach your CV in the email that opens.</p>
                <button type="submit" className="tec-btn-primary text-xs tracking-widest w-full justify-center mt-5"><Mail className="w-4 h-4" /> CONTINUE TO EMAIL</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
