import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Ticket Support | Tadpole Engineering', description: 'Raise a support request with Tadpole Engineering.' };
export default function Page() {
  return <InfoPage tag="Support" title="Ticket" accent="Support"
    intro="Need help with an order, quality query, or technical request? Raise a ticket and our team will respond."
    sections={[
      { h: 'How to raise a ticket', list: ['Email info@tadpoletec.com with the subject line "Support Ticket"', 'Include your company name, part number or PO reference, and a short description', 'Attach drawings, photos or inspection reports where relevant', 'Our team acknowledges requests on receipt and follows up with an owner and next steps'] },
      { h: 'Urgent issues', p: 'For line-stopping or quality-critical issues, call us directly using the phone number in the website header and mention "urgent" in your email.' },
    ]}
    links={[{ label: 'Email a ticket', href: 'mailto:info@tadpoletec.com?subject=Support%20Ticket', desc: 'info@tadpoletec.com' }, { label: 'Use contact form', href: '/contact', desc: 'Send us a detailed message' }]} />;
}
