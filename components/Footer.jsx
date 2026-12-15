'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const SUPA_URL = 'https://qjunfqprynplidkaqshr.supabase.co';
const SUPA_KEY = 'sb_publishable_3kP32g3omrLxVbmct4AOzw_6DS6CgC2'; // public client key; table is write-only via RPC

const support = [
  { label: 'Ticket support', href: '/ticket-support' },
  { label: 'Help Center', href: '/help-center' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Community', href: '/community' },
];
const company = [
  { label: 'About Us', href: '/about' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Career', href: '/careers' },
  { label: 'News & Article', href: '/news' },
  { label: 'Legal Notice', href: '/legal-notice' },
];

const socials = [
  {
    href: 'https://www.facebook.com/tadpoletec',
    label: 'Facebook',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    href: 'https://www.linkedin.com/company/tadpoletec/',
    label: 'LinkedIn',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    href: 'https://x.com/tadpole_tec?s=21',
    label: 'X (Twitter)',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    href: 'https://www.instagram.com/tadpole_tec?igsh=a25ld3l6ZGZnbTEz',
    label: 'Instagram',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
        <circle cx="17.5" cy="6.5" r="1.5"/>
      </svg>
    ),
  },
  {
    href: 'https://youtube.com/@tadpoletec?si=2q1EqXTDOLAvmOqV',
    label: 'YouTube',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const [fire, setFire] = useState(false);
  const [nlName, setNlName] = useState('');
  const [nlEmail, setNlEmail] = useState('');
  const [nlErr, setNlErr] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const check = () => setFire(document.documentElement.classList.contains('fire'));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="bg-tec-light dark:bg-tec-navy border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="mb-4">
              <Link href="/" className="flex items-center gap-3" aria-label="Tadpole Engineering home">
                <Image src={fire ? '/logo-fire.png' : '/logo-blue.png'} alt="Tadpole Engineering logo" width={319} height={500} className="object-contain h-14 w-auto" />
                <div className="leading-tight">
                  <div className="font-black text-base tracking-widest text-tec-navy dark:text-white uppercase">TADPOLE</div>
                  <div className="text-[10px] tracking-[0.25em] text-tec-blue dark:text-tec-cyan uppercase font-semibold">ENGINEERING</div>
                </div>
              </Link>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Make way for your leap</p>
            <div className="flex items-center gap-2.5 flex-wrap">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-tec-cyan hover:text-tec-cyan transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-tec-navy dark:text-white mb-4 text-sm">Support</h4>
            <ul className="space-y-2.5">
              {support.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-tec-cyan flex-shrink-0" />
                  <Link href={item.href} className="text-sm text-gray-500 dark:text-gray-400 hover:text-tec-cyan transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-tec-navy dark:text-white mb-4 text-sm">Company</h4>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-tec-cyan flex-shrink-0" />
                  <Link href={item.href} className="text-sm text-gray-500 dark:text-gray-400 hover:text-tec-cyan transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-tec-navy dark:text-white mb-3 text-sm">Newsletter</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Subscribe to our Newsletter & Event right now to be updated.</p>
            {done ? (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 text-sm text-emerald-700 dark:text-emerald-300">
                Thank you{nlName ? `, ${nlName}` : ''}! You are subscribed to TEC news and event updates.
                <button type="button" onClick={() => setDone(false)} className="block mt-2 text-xs underline">Use a different email</button>
              </div>
            ) : (
              <form noValidate onSubmit={async (e) => {
                e.preventDefault();
                if (busy) return;
                if (!/^\S+@\S+\.\S+$/.test(nlEmail.trim())) { setNlErr('Please enter a valid email address.'); return; }
                setNlErr(''); setBusy(true);
                try {
                  const r = await fetch(`${SUPA_URL}/rest/v1/rpc/subscribe_tec_newsletter`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', apikey: SUPA_KEY, Authorization: `Bearer ${SUPA_KEY}` },
                    body: JSON.stringify({ p_email: nlEmail.trim(), p_name: nlName.trim() || null }),
                  });
                  if (!r.ok) throw new Error('failed');
                  setDone(true);
                } catch (err) {
                  setNlErr('Could not subscribe right now. Please try again or email info@tadpoletec.com.');
                } finally { setBusy(false); }
              }}>
                <div className="flex gap-2 mb-2">
                  <input type="text" value={nlName} onChange={(e) => setNlName(e.target.value)} placeholder="Name" aria-label="Name" className="flex-1 min-w-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 outline-none focus:border-tec-cyan" />
                  <input type="email" value={nlEmail} onChange={(e) => setNlEmail(e.target.value)} placeholder="Email" aria-label="Email" className="flex-1 min-w-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 outline-none focus:border-tec-cyan" />
                </div>
                {nlErr && <p className="text-xs text-red-500 mb-2">{nlErr}</p>}
                <button type="submit" disabled={busy} className="w-full tec-btn-primary justify-center text-xs py-3 tracking-widest rounded-full">
                  {busy ? 'SUBSCRIBING...' : 'SIGN UP NEWSLETTER'}
                </button>
                <p className="text-[11px] text-gray-400 mt-2">Unsubscribe anytime by emailing info@tadpoletec.com. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">Copyright &copy; {new Date().getFullYear()} Tadpole Engineering Consultancy Pvt Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="text-xs text-gray-400 hover:text-tec-cyan transition-colors">Terms of use</Link>
            <span className="text-gray-300 dark:text-gray-700">|</span>
            <Link href="/privacy" className="text-xs text-gray-400 hover:text-tec-cyan transition-colors">Privacy Policy</Link>
            <span className="text-gray-300 dark:text-gray-700">|</span>
            <Link href="/cookies" className="text-xs text-gray-400 hover:text-tec-cyan transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
