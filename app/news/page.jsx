import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'News & Articles | Tadpole Engineering', description: 'News and updates from Tadpole Engineering.' };
export default function Page() {
  return <InfoPage tag="Company" title="News &" accent="Articles"
    intro="Company updates, milestones and industry insights from Tadpole Engineering."
    sections={[
      { h: 'Latest updates', p: 'Our newsroom is being refreshed. For the latest announcements, follow our social channels or subscribe to our newsletter in the page footer.' },
      { h: 'Press & media enquiries', p: 'For press kits, interviews or media requests, write to info@tadpoletec.com.' },
    ]}
    links={[{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/tadpoletec/', desc: 'Latest company news' }, { label: 'YouTube', href: 'https://youtube.com/@tadpoletec?si=2q1EqXTDOLAvmOqV', desc: 'Videos and walkthroughs' }]} />;
}
