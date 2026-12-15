import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'FAQ | Tadpole Engineering', description: 'Frequently asked questions about Tadpole Engineering Consultancy.' };
export default function Page() {
  return <InfoPage tag="Support" title="Frequently Asked" accent="Questions"
    intro="Answers to the questions we hear most often from customers and partners."
    faqs={[
      { q: 'What does Tadpole Engineering manufacture?', a: 'We manufacture automotive components including sheet metal stamping parts, hot stamping panels, sunroof guide rails, seat frames, and wire and tube formed parts, along with press tools, welding and checking fixtures.' },
      { q: 'Which industries do you serve?', a: 'Our primary focus is the automotive industry. Our expertise also extends to aerospace, locomotive and heavy fabrication (yellow goods).' },
      { q: 'What materials and strengths can you handle?', a: 'We form ferrous and non-ferrous metals with tensile strengths from 270 MPa to 1200 MPa.' },
      { q: 'Which processes do you offer in-house?', a: 'Tool design and manufacturing, stamping, welding (resistance, MIG, arc, robotic and manual), hemming, riveting, brazing, painting, ED / CED coating, powder coating and anodizing.' },
      { q: 'Which certifications do you hold?', a: 'We are IATF 16949 and ISO 9001 certified. See our Sustainability page for environmental and safety standards.' },
      { q: 'Where are your plants located?', a: 'We operate in Chennai, Pune and NCR. Visit the Find Us page for details.' },
      { q: 'How do I request a quote?', a: 'Use our contact form or email info@tadpoletec.com with your drawings, volumes and timelines.' },
    ]}
    cta={{ label: 'Still have questions? Contact us', href: '/contact' }} />;
}
