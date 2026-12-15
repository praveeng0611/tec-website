import Link from 'next/link';

export default function InfoPage({ tag, title, accent, intro, sections = [], faqs, links, cta }) {
  return (
    <div className="pt-16 bg-white dark:bg-tec-dark-bg">
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-tec-navy via-tec-blue to-tec-navy dark:from-tec-dark-bg dark:via-[#0F2547] dark:to-tec-dark-bg">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full border border-tec-cyan" />
          <div className="absolute bottom-0 right-20 w-48 h-48 rounded-full border border-tec-cyan" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="tec-tag mb-4 inline-flex">{tag}</div>
          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
            {title} {accent && <span className="text-tec-cyan">{accent}</span>}
          </h1>
          {intro && <p className="text-blue-200/70 text-base max-w-2xl leading-relaxed">{intro}</p>}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {sections.map((s) => (
            <div key={s.h} className="bg-tec-light dark:bg-tec-dark-card rounded-2xl p-7 border border-tec-blue/10 dark:border-tec-cyan/10">
              <h2 className="font-bold text-tec-navy dark:text-white text-lg mb-3">{s.h}</h2>
              {s.p && <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{s.p}</p>}
              {s.list && (
                <ul className="mt-3 space-y-2">
                  {s.list.map((li) => (
                    <li key={li} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-tec-cyan mt-2 flex-shrink-0" />
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {faqs && (
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group bg-tec-light dark:bg-tec-dark-card rounded-2xl border border-tec-blue/10 dark:border-tec-cyan/10 p-5">
                  <summary className="cursor-pointer font-semibold text-tec-navy dark:text-white text-sm list-none flex justify-between items-center">
                    {f.q}
                    <span className="text-tec-cyan group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          )}

          {links && (
            <div className="grid sm:grid-cols-2 gap-4">
              {links.map((l) => (
                <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  className="bg-tec-light dark:bg-tec-dark-card rounded-2xl p-5 border border-tec-blue/10 dark:border-tec-cyan/10 hover:border-tec-cyan/50 transition-all">
                  <div className="font-bold text-tec-navy dark:text-white text-sm mb-1">{l.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{l.desc}</div>
                </a>
              ))}
            </div>
          )}

          {cta && (
            <div className="text-center pt-4">
              <Link href={cta.href} className="tec-btn-primary inline-flex">{cta.label}</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
