import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Leadership | Tadpole Engineering', description: 'Leadership and values at Tadpole Engineering Consultancy.' };
export default function Page() {
  return <InfoPage tag="Company" title="Our" accent="Leadership"
    intro="We believe that it takes great people to deliver a great product."
    sections={[
      { h: 'Leadership philosophy', p: 'Our leadership team brings together engineering depth, manufacturing discipline and a customer-first mindset. We stay close to the shop floor, invest in our people, and hold ourselves to global automotive standards.' },
      { h: 'What guides us', list: ['Innovate: solving customer problems with engineering-led solutions', 'Enhance: continuous improvement in quality, cost and delivery', 'Persist: building products and partnerships that last'] },
      { h: 'Meet the team', p: 'To be introduced to our leadership team or arrange a plant visit, please get in touch.' },
    ]}
    cta={{ label: 'Contact our team', href: '/contact' }} />;
}
