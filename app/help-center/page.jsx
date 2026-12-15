import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Help Center | Tadpole Engineering', description: 'Find answers and resources for working with Tadpole Engineering.' };
export default function Page() {
  return <InfoPage tag="Support" title="Help" accent="Center"
    intro="Quick routes to the information you need about our capabilities, locations and how to get in touch."
    links={[
      { label: 'Our products & capabilities', href: '/products', desc: 'Stamping, welding, coating and more' },
      { label: 'Frequently asked questions', href: '/faq', desc: 'Quick answers to common queries' },
      { label: 'Find our plants', href: '/contact', desc: 'Chennai, Pune and NCR locations' },
      { label: 'Raise a support ticket', href: '/ticket-support', desc: 'Get help from our team' },
      { label: 'Sustainability', href: '/sustainability', desc: 'Our environmental commitments' },
      { label: 'Contact us', href: '/contact', desc: 'Talk to our team directly' },
    ]} />;
}
