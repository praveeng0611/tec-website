'use client';
import { useEffect, useState } from 'react';
import { X, Send } from 'lucide-react';

// Update this single line with the real business WhatsApp number (country code + number, digits only).
const WHATSAPP_NUMBER = '919582428548';
const QUICK = [
  'I want a product / quotation enquiry',
  'Need details about hot stamping',
  'Question about an existing order',
  'Careers and hiring',
  'Visit / plant location',
];

const WaIcon = (p) => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.18 1.6 6L4 29l8.17-1.57a12 12 0 0 0 3.87.64C22.67 28.07 28 22.67 28 16.04 28 9.4 22.68 3 16.04 3Zm0 22a9.9 9.9 0 0 1-3.2-.53l-.46-.16-4.85.93.96-4.72-.3-.48A9.9 9.9 0 0 1 6.1 15.03C6.1 9.56 10.56 5.1 16.04 5.1c5.48 0 9.9 4.46 9.9 9.94 0 5.47-4.42 9.96-9.9 9.96Zm5.43-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

export default function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [name, setName] = useState('');
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 6000);
    const k = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => { clearTimeout(t); window.removeEventListener('keydown', k); };
  }, []);

  const go = (text) => {
    const body = `${name.trim() ? `Hi, I'm ${name.trim()}. ` : 'Hi TEC team, '}${text || 'I have a general query.'}\n\n(Sent from tec.gnosisolabs.com)`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2.5rem)] sm:w-[360px] rounded-3xl overflow-hidden shadow-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-tec-dark-card" role="dialog" aria-label="WhatsApp chat">
          <div className="bg-[#075E54] text-white px-5 py-4 flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center"><WaIcon className="w-6 h-6" /></span>
            <div className="flex-1">
              <div className="font-bold leading-tight">Tadpole Engineering</div>
              <div className="text-xs text-white/75 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#25D366]" />Chat for general queries</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center"><X className="w-4 h-4" /></button>
          </div>
          <div className="p-4 bg-[#ECE5DD] dark:bg-[#0B141A] max-h-[60vh] overflow-y-auto">
            <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white dark:bg-[#202C33] text-[#111B21] dark:text-gray-100 text-sm px-4 py-3 shadow-sm leading-relaxed">
              Hello! Welcome to Tadpole Engineering. How can we help you today? Pick a topic or type your question.
              <div className="text-[10px] text-gray-400 mt-1">Replies during business hours</div>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {QUICK.map((q) => (<button key={q} onClick={() => go(q)} className="px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-[#202C33] text-[#075E54] dark:text-[#25D366] border border-[#25D366]/40 hover:bg-[#25D366] hover:text-white transition">{q}</button>))}
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); go(msg); setMsg(''); }} className="p-3 bg-white dark:bg-tec-dark-card border-t border-gray-100 dark:border-gray-800 space-y-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" aria-label="Your name" className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-tec-dark-bg px-3 py-2 text-sm text-tec-navy dark:text-gray-100 outline-none focus:border-[#25D366]" />
            <div className="flex gap-2">
              <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Type your message" aria-label="Message" className="flex-1 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-tec-dark-bg px-4 py-2.5 text-sm text-tec-navy dark:text-gray-100 outline-none focus:border-[#25D366]" />
              <button type="submit" aria-label="Send on WhatsApp" className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white flex items-center justify-center flex-shrink-0"><Send className="w-4 h-4" /></button>
            </div>
            <p className="text-[10px] text-gray-400 text-center">Opens WhatsApp. For urgent plant or order issues use <a href="/ticket-support" className="underline">Ticket Support</a>.</p>
          </form>
        </div>
      )}
      {!open && nudge && (
        <button onClick={() => setOpen(true)} className="hidden sm:block rounded-2xl rounded-br-sm bg-white dark:bg-tec-dark-card text-tec-navy dark:text-gray-100 text-xs font-semibold px-4 py-2.5 shadow-lg border border-black/5 dark:border-white/10">Questions? Chat with us</button>
      )}
      <button onClick={() => setOpen(!open)} aria-label={open ? 'Close WhatsApp chat' : 'Chat on WhatsApp'} className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105">
        {!open && <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />}
        {open ? <X className="w-6 h-6 relative" /> : <WaIcon className="w-8 h-8 relative" />}
      </button>
    </div>
  );
}
