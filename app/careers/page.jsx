import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Careers | Tadpole Engineering', description: 'Build your career with Tadpole Engineering.' };
export default function Page() {
  return <InfoPage tag="Company" title="Build your" accent="Career"
    intro="Join a growing automotive component manufacturer and make way for your leap."
    sections={[
      { h: 'Why work with us', list: ['Hands-on exposure to stamping, welding, tooling and coating technologies', 'IATF 16949 quality systems and global customer programmes', 'Learning culture with room to grow across plants in Chennai, Pune and NCR', 'Safety and sustainability built into daily work'] },
      { h: 'Areas we hire in', list: ['Tool design and tool room', 'Production and manufacturing engineering', 'Quality and process engineering', 'Maintenance, supply chain and administration'] },
      { h: 'How to apply', p: 'Send your CV and preferred role to info@tadpoletec.com with the subject "Career Application", or connect with us on LinkedIn.' },
    ]}
    links={[{ label: 'Email your CV', href: 'mailto:info@tadpoletec.com?subject=Career%20Application', desc: 'info@tadpoletec.com' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/tadpoletec/', desc: 'Follow us for openings' }]} />;
}
