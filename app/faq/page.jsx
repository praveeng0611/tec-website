import FaqExplorer from '../../components/FaqExplorer';
import { FAQS } from '../../components/faqData';

export const metadata = {
  title: 'FAQ | Tadpole Engineering',
  description: 'Answers about Tadpole Engineering: products, hot stamping, certifications, manufacturing capability, quotations, plants and careers.',
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FaqExplorer />
    </>
  );
}
