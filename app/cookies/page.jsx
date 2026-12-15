import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Cookie Policy | Tadpole Engineering', description: 'How the Tadpole Engineering website uses cookies and local storage.' };
export default function Page() {
  return <InfoPage tag="Legal" title="Cookie" accent="Policy"
    sections={[
      { h: 'What we use', p: 'This website uses minimal browser storage to remember your display preferences, such as light or dark mode and colour theme. Standard technical cookies may be set by our hosting provider to deliver the site securely.' },
      { h: 'Analytics and advertising', p: 'We do not use advertising cookies. If analytics are enabled in future, this policy will be updated.' },
      { h: 'Managing cookies', p: 'You can clear or block cookies and site data in your browser settings. Doing so may reset your saved preferences.' },
    ]} />;
}
