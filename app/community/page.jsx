import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Community | Tadpole Engineering', description: 'Follow Tadpole Engineering on social media.' };
export default function Page() {
  return <InfoPage tag="Support" title="Join Our" accent="Community"
    intro="Follow Tadpole Engineering for plant updates, milestones, and news from across our teams."
    links={[
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/tadpoletec/', desc: 'Company updates and careers' },
      { label: 'Facebook', href: 'https://www.facebook.com/tadpoletec', desc: 'News and events' },
      { label: 'Instagram', href: 'https://www.instagram.com/tadpole_tec?igsh=a25ld3l6ZGZnbTEz', desc: 'Behind the scenes on the shop floor' },
      { label: 'YouTube', href: 'https://youtube.com/@tadpoletec?si=2q1EqXTDOLAvmOqV', desc: 'Videos and facility walkthroughs' },
      { label: 'X (Twitter)', href: 'https://x.com/tadpole_tec?s=21', desc: '@tadpole_tec' },
    ]} />;
}
