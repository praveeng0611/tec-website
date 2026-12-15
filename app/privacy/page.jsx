import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Privacy Policy | Tadpole Engineering', description: 'How Tadpole Engineering handles your personal information.' };
export default function Page() {
  return <InfoPage tag="Legal" title="Privacy" accent="Policy"
    intro="We respect your privacy and handle personal information responsibly."
    sections={[
      { h: 'Information we collect', p: 'Details you provide through our contact form, newsletter sign-up or email (such as name, email, phone number, company and message), and basic technical data such as browser type and pages visited.' },
      { h: 'How we use it', list: ['To respond to enquiries and quotation requests', 'To send updates if you subscribe to our newsletter', 'To improve our website and services'] },
      { h: 'Sharing', p: 'We do not sell personal information. We share it only with service providers who help us operate the website and as required by law.' },
      { h: 'Your choices', p: 'You may request access, correction or deletion of your information, or unsubscribe from communications, by writing to info@tadpoletec.com.' },
    ]} />;
}
