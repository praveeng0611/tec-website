'use client';
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check, Building2, Factory, Globe2 } from 'lucide-react';

const SUPA_URL = 'https://qjunfqprynplidkaqshr.supabase.co';
const SUPA_KEY = 'sb_publishable_3kP32g3omrLxVbmct4AOzw_6DS6CgC2'; // public client key; table is write-only via RPC

const LOCS = [
  { id: 'pune', city: 'Pune', type: 'Headquarters & Manufacturing', icon: Building2, address: 'Plot No. 12, Industrial Area, Chakan, Pune – 410501, Maharashtra, India', phone: '+91 20 1234 5678', email: 'pune@tadpoletec.com', hours: 'Mon – Sat: 8:00 AM – 6:00 PM IST', map: 'Chakan Industrial Area, Pune, Maharashtra, India' },
  { id: 'chennai', city: 'Chennai', type: 'Manufacturing Plant', icon: Factory, address: 'SIPCOT Industrial Complex, Gummidipoondi, Chennai – 601201, Tamil Nadu, India', phone: '+91 44 2345 6789', email: 'chennai@tadpoletec.com', hours: 'Mon – Sat: 8:00 AM – 6:00 PM IST', map: 'SIPCOT Gummidipoondi, Chennai, Tamil Nadu, India' },
  { id: 'ncr', city: 'NCR', type: 'Manufacturing Plant', icon: Factory, address: 'Delhi NCR region. Please contact us for the exact plant address.', phone: '+91 98765 43210', email: 'info@tadpoletec.com', hours: 'Mon – Sat: 8:00 AM – 6:00 PM IST', map: 'Delhi NCR, India' },
  { id: 'global', city: 'Global enquiries', type: 'Sales & Liaison', icon: Globe2, address: 'International customers can reach our sales team by email or phone, and we will arrange a call.', phone: '+91 98765 43210', email: 'global@tadpoletec.com', hours: 'By appointment', map: 'India' },
];
const TYPES = ['General Inquiry', 'Request a Quote', 'Partnership / OEM Supply', 'Careers', 'Technical Support', 'Other'];
const field = 'w-full bg-tec-light dark:bg-tec-dark-card border border-tec-blue/15 dark:border-tec-cyan/15 rounded-xl px-4 py-3 text-sm text-tec-navy dark:text-white placeholder-gray-400 outline-none focus:border-tec-cyan transition-colors';

export default function ContactLocations() {
  const [active, setActive] = useState('pune');
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', type: '', message: '' });
  const [state, setState] = useState('idle'); // idle | sending | done | error
  const loc = LOCS.find((l) => l.id === active);
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    try {
      const r = await fetch(`${SUPA_URL}/rest/v1/rpc/submit_tec_contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPA_KEY, Authorization: `Bearer ${SUPA_KEY}` },
        body: JSON.stringify({ p_name: form.name, p_email: form.email, p_message: form.message, p_company: form.company, p_phone: form.phone, p_type: form.type, p_location: loc.city }),
      });
      if (!r.ok) throw new Error('failed');
      setState('done');
    } catch (err) { setState('error'); }
  };

  const rows = [
    [MapPin, loc.address, null], [Phone, loc.phone, `tel:${loc.phone.replace(/\s/g, '')}`], [Mail, loc.email, `mailto:${loc.email}`], [Clock, loc.hours, null],
  ];

  return (
    <div className="pt-16 bg-white dark:bg-tec-dark-bg">
      <section className="relative bg-tec-navy dark:bg-tec-dark-bg py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10"><div className="absolute top-10 right-10 w-72 h-72 rounded-full border border-tec-cyan" /></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="tec-tag mb-4 inline-flex">Contact and locations</div>
          <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-5">Talk to us, or <span className="text-tec-cyan">visit a plant.</span></h1>
          <p className="text-blue-200/70 max-w-xl leading-relaxed">Pick a location to see how to reach it, then send us your enquiry. Our team replies within 1 to 2 business days.</p>
        </div>
      </section>

      <section className="py-16 bg-tec-light dark:bg-tec-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8 items-start">
          {/* Locations */}
          <div className="lg:col-span-3 bg-white dark:bg-tec-dark-bg rounded-2xl overflow-hidden border border-tec-blue/10 dark:border-tec-cyan/10 shadow-sm">
            <div className="flex flex-wrap gap-2 p-4 border-b border-gray-100 dark:border-gray-800">
              {LOCS.map((l) => (<button key={l.id} onClick={() => setActive(l.id)} className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition ${active === l.id ? 'bg-tec-blue text-white' : 'bg-tec-light dark:bg-tec-dark-card text-gray-500 dark:text-gray-300 hover:text-tec-cyan'}`}>{l.city.toUpperCase()}</button>))}
            </div>
            <div className="h-64 bg-tec-blue/10 dark:bg-tec-dark-card">
              <iframe key={loc.id} title={`Map of ${loc.city}`} width="100%" height="100%" style={{ border: 0 }} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(loc.map)}&output=embed`} />
            </div>
            <div className="p-7">
              <div className="text-tec-cyan text-xs font-bold tracking-widest uppercase mb-1">{loc.type}</div>
              <h2 className="text-2xl font-black text-tec-navy dark:text-white mb-5">{loc.city}</h2>
              <ul className="space-y-3.5">
                {rows.map(([Icon, text, href], i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-tec-light dark:bg-tec-dark-card flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-tec-cyan" /></span>
                    {href ? <a href={href} className="text-sm text-gray-600 dark:text-gray-300 hover:text-tec-cyan pt-1.5">{text}</a> : <span className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pt-1.5">{text}</span>}
                  </li>))}
              </ul>
              <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400">General email: <a className="text-tec-cyan font-semibold" href="mailto:info@tadpoletec.com">info@tadpoletec.com</a></div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white dark:bg-tec-dark-bg rounded-2xl p-7 border border-tec-blue/10 dark:border-tec-cyan/10 shadow-sm lg:sticky lg:top-24">
            {state === 'done' ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-4"><Check className="w-8 h-8" /></div>
                <h3 className="text-xl font-black text-tec-navy dark:text-white mb-2">Message received</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Thank you. Our team will reply within 1 to 2 business days.</p>
                <button onClick={() => { setState('idle'); setForm({ name: '', company: '', email: '', phone: '', type: '', message: '' }); }} className="mt-5 text-tec-cyan text-sm hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3.5">
                <h2 className="text-xl font-black text-tec-navy dark:text-white mb-1">Send us a message</h2>
                <p className="text-xs text-gray-400 mb-2">Regarding: <b className="text-tec-cyan">{loc.city}</b></p>
                <input required name="name" value={form.name} onChange={set} placeholder="Full name *" aria-label="Full name" className={field} />
                <div className="grid grid-cols-2 gap-3">
                  <input name="company" value={form.company} onChange={set} placeholder="Company" aria-label="Company" className={field} />
                  <input type="tel" name="phone" value={form.phone} onChange={set} placeholder="Phone" aria-label="Phone" className={field} />
                </div>
                <input required type="email" name="email" value={form.email} onChange={set} placeholder="Email *" aria-label="Email" className={field} />
                <select name="type" value={form.type} onChange={set} aria-label="Inquiry type" className={field}><option value="">Inquiry type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
                <textarea required name="message" value={form.message} onChange={set} rows={4} placeholder="How can we help? *" aria-label="Message" className={`${field} resize-none`} />
                {state === 'error' && <p className="text-xs text-red-500">Could not send right now. Please try again or email info@tadpoletec.com.</p>}
                <button type="submit" disabled={state === 'sending'} className="tec-btn-primary w-full justify-center text-sm tracking-widest">{state === 'sending' ? 'SENDING...' : 'SEND MESSAGE'} <Send className="w-4 h-4" /></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
