import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Legal Notice | Tadpole Engineering', description: 'Legal notice for Tadpole Engineering Consultancy Pvt Ltd.' };
export default function Page() {
  return <InfoPage tag="Legal" title="Legal" accent="Notice"
    sections={[
      { h: 'Company', p: 'This website is operated by Tadpole Engineering Consultancy Pvt Ltd (TECPL). Contact: info@tadpoletec.com.' },
      { h: 'Content and liability', p: 'Information on this website is provided for general information about our capabilities and may change without notice. While we take care to keep it accurate, we make no warranty as to completeness. Specifications are confirmed in formal quotations and agreements.' },
      { h: 'Intellectual property', p: 'The Tadpole Engineering name, logo, text, graphics and layout are the property of TECPL unless stated otherwise. Reproduction without written permission is not permitted.' },
      { h: 'External links', p: 'We are not responsible for the content of third-party websites linked from this site, including our social media pages.' },
    ]} />;
}
