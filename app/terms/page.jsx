import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Terms of Use | Tadpole Engineering', description: 'Terms of use for the Tadpole Engineering website.' };
export default function Page() {
  return <InfoPage tag="Legal" title="Terms of" accent="Use"
    intro="By accessing this website you agree to the following terms."
    sections={[
      { h: 'Use of this website', p: 'This website is provided for information about Tadpole Engineering Consultancy Pvt Ltd and its services. You agree to use it lawfully and not to attempt to disrupt or gain unauthorised access to it.' },
      { h: 'No offer', p: 'Content on this site does not constitute a quotation or contract. Commercial terms are governed by written agreements between the parties.' },
      { h: 'Intellectual property', p: 'All content, trademarks and logos are owned by TECPL or its licensors and may not be copied or reused without permission.' },
      { h: 'Limitation of liability', p: 'To the extent permitted by law, TECPL is not liable for losses arising from use of this website or reliance on its content.' },
      { h: 'Changes', p: 'We may update these terms at any time. Continued use of the website means you accept the updated terms.' },
    ]} />;
}
