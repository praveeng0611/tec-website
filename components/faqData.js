export const FAQ_CATEGORIES = [
  { id: 'about', label: 'About TEC' },
  { id: 'products', label: 'Products' },
  { id: 'hot', label: 'Hot stamping & materials' },
  { id: 'mfg', label: 'Manufacturing' },
  { id: 'quality', label: 'Quality & certifications' },
  { id: 'work', label: 'Working with us' },
  { id: 'support', label: 'Support & visits' },
  { id: 'green', label: 'Sustainability' },
  { id: 'careers', label: 'Careers' },
];

// Facts are taken from the TEC website (About, Products, Find Us, Sustainability). Where something depends on the project, answers say so.
export const FAQS = [
  // ── About
  { c: 'about', q: 'Who is Tadpole Engineering Consultancy (TEC)?', a: 'Tadpole Engineering Consultancy Pvt Ltd (TECPL) is a rapidly growing automotive component manufacturer. We make sunroof guide rails and frames, body-in-white sheet metal parts, hot-stamped structural parts, seat frames and mechanisms, and wire- and tube-formed parts, supported by an in-house tooling centre and coating lines.', link: { href: '/about', label: 'About TEC' } },
  { c: 'about', q: 'When and how was TEC founded?', a: 'TEC was established in 2017 by industry professionals with more than 20 years of experience in domestic and international automotive markets.' },
  { c: 'about', q: 'What are the key milestones in TEC\'s history?', a: '2017: company founded. 2018: advanced in-house tooling centre launched for hot and cold stamping dies, fixtures and automation. 2020: scaled into full automotive component manufacturing. 2021: large-press stamping lines (up to 1200 T tandem) commissioned at our SIPCOT facility. 2023: dedicated hot stamping operations inaugurated in Pune with a 1000 T press, robotic pick-and-place and a furnace line.', link: { href: '/about', label: 'Read our story' } },
  { c: 'about', q: 'Where are your plants located?', a: 'We operate in Chennai (SIPCOT Industrial Complex, Gummidipoondi), Pune (Chakan Industrial Area) and the NCR region. Full addresses and contacts are on the Find Us page.', link: { href: '/find-us', label: 'Find Us' } },
  { c: 'about', q: 'How large is the TEC team?', a: 'More than 240 skilled professionals across engineering, tooling, production, quality and support.' },
  { c: 'about', q: 'Which industries do you serve?', a: 'Our primary focus is the automotive industry. Our expertise also extends to aerospace, locomotive and heavy fabrication (yellow goods).' },
  { c: 'about', q: 'Do you supply outside India?', a: 'Yes. TEC has a global supply presence, with components supplied to customers across multiple countries. See the Find Us page for our regional reach.', link: { href: '/find-us', label: 'Our reach' } },
  { c: 'about', q: 'Do you handle design as well as manufacturing?', a: 'Yes. We work with customers from initial design and process planning through industrialisation and production, using tools such as AutoForm, UG NX and SolidWorks.' },

  // ── Products
  { c: 'products', q: 'What products does TEC manufacture?', a: 'Sunroof aluminium guide rail profiles, sunroof sheet metal frames, body-in-white (BIW) sheet metal components, seat frames and mechanisms, hot-stamped structural parts, wire-formed parts, pipe-bent components, plus tool dies, fixtures and automation.', link: { href: '/products', label: 'View products' } },
  { c: 'products', q: 'What are sunroof guide rails and how are yours made?', a: 'Guide rails are the aluminium profiles that guide a sunroof panel as it slides. Ours are produced on CNC aluminium profile bending machines and finished with automatic anodizing for corrosion resistance, then integrated into guide rail and mechanism assembly lines.' },
  { c: 'products', q: 'Do you make complete sunroof frames?', a: 'We make stamped and welded sheet metal frames for sunroof assemblies on tandem press lines up to 1200 T, with robotic MIG welding, resistance and spot welding, and clinching nut assembly for high-volume production.' },
  { c: 'products', q: 'What are BIW (body-in-white) components?', a: 'BIW parts are the structural and semi-structural sheet metal pieces that form a vehicle body before painting, such as panels, reinforcements and brackets. We stamp them from ferrous materials between 270 and 1200 MPa tensile strength.' },
  { c: 'products', q: 'What seat products do you offer?', a: 'Seat frame assemblies and recliner mechanisms for passenger and commercial vehicles, plus seat belt metal parts, built on dedicated mechanism assembly lines with orbital riveting, MIG welding and robotic hemming.' },
  { c: 'products', q: 'What are wire-formed parts used for?', a: 'Wire-formed components appear in seat frames, restraint systems and structural brackets across automotive and locomotive platforms. We form them on 7-axis CNC wire bending machines for wire up to 14 mm diameter.' },
  { c: 'products', q: 'What pipe and tube bending can you do?', a: 'We bend tube and pipe on 5-axis CNC machines up to 26 mm diameter. Typical uses include exhaust brackets, chassis components and hydraulic lines.' },
  { c: 'products', q: 'Do you make fuel tanks and skin panels?', a: 'Yes. Our press and welding capability covers functional components such as fuel tanks and large skin panels in ferrous and non-ferrous metals.' },
  { c: 'products', q: 'Can you supply tooling, dies and fixtures separately?', a: 'Our in-house tooling centre builds hot and cold stamping dies, welding fixtures, checking fixtures and custom automation. Contact us to discuss standalone tooling requirements.', link: { href: '/contact', label: 'Discuss tooling' } },
  { c: 'products', q: 'Do you work with non-automotive customers?', a: 'Yes. We apply the same processes to aerospace, locomotive and heavy fabrication projects.' },

  // ── Hot stamping & materials
  { c: 'hot', q: 'What is hot stamping?', a: 'Hot stamping (press hardening) heats steel blanks in a furnace, forms them in a die, and quenches them in the tool. The result is a part with very high strength that holds its shape precisely.' },
  { c: 'hot', q: 'Why is hot stamping used in vehicles?', a: 'Because the finished steel is much stronger, designers can use thinner material and fewer parts, which helps cut weight while improving crash performance. It is widely used for safety-critical structures such as the passenger cell.' },
  { c: 'hot', q: 'What strength can your hot stamping reach?', a: 'Our hot stamping line in Pune is capable of components up to 1500 MPa for crash-critical structural applications.' },
  { c: 'hot', q: 'What equipment does your hot stamping line use?', a: 'A 1000 T hot stamping press, robotic pick-and-place and a full furnace infrastructure, supported by hot forming simulation in AutoForm.' },
  { c: 'hot', q: 'What tensile strengths can you form by cold stamping?', a: 'Ferrous materials from 270 MPa up to 1200 MPa tensile strength on our progressive, transfer, hydraulic and tandem lines.' },
  { c: 'hot', q: 'Do you simulate forming before building tools?', a: 'Yes. We use hot forming simulation, wire forming and pipe bending simulation, and AutoForm process planning to reduce risk before steel is cut.' },
  { c: 'hot', q: 'Can you form aluminium as well as steel?', a: 'Yes. We handle ferrous and non-ferrous metals, and our sunroof guide rails are aluminium profiles.' },

  // ── Manufacturing
  { c: 'mfg', q: 'What press capacities do you have?', a: 'Progressive lines from 150 T to 600 T, a 400 T transfer press, hydraulic presses of 400 T and 600 T, tandem lines up to 1200 T, and a 1000 T hot stamping press.' },
  { c: 'mfg', q: 'What welding processes do you offer?', a: 'Resistance and spot welding, MIG welding and arc welding, both robotic and manual, along with orbital riveting, brazing and clinching nut assembly.' },
  { c: 'mfg', q: 'Do you offer hemming?', a: 'Yes, through tool-based and robotic hemming, commonly used on doors, hoods and seat components.' },
  { c: 'mfg', q: 'Can you laser cut and mark parts?', a: 'Yes. We have 3D laser cutting and marking capability for formed parts.' },
  { c: 'mfg', q: 'What surface treatments are available?', a: 'Automatic anodizing, CED (electro-deposition) coating and Teflon coating lines, plus powder coating and painting.' },
  { c: 'mfg', q: 'Do you build your own automation and fixtures?', a: 'Yes. Our tool room designs and builds custom automation special purpose machines (SPMs), welding fixtures and checking fixtures on 3-axis and 5-axis VMC machines.' },

  // ── Quality
  { c: 'quality', q: 'Which certifications does TEC hold?', a: 'IATF 16949 and ISO 9001 for quality, ISO 14001 for environment, ISO 45001 for occupational health and safety, and ISO 28000 and EcoVadis as listed on our About page.', link: { href: '/sustainability', label: 'Sustainability & standards' } },
  { c: 'quality', q: 'What does IATF 16949 mean for my project?', a: 'IATF 16949 is the global quality management standard for automotive suppliers. It means our processes for planning, control, traceability and continual improvement meet what automotive customers expect.' },
  { c: 'quality', q: 'How do you check part quality?', a: 'Every component goes through quality assurance before it leaves our facilities, supported by dedicated checking fixtures designed in-house and validation during development.' },
  { c: 'quality', q: 'What documentation can I request for a new part?', a: 'Typical automotive documentation is supported under our quality system. Tell us which documents you need in your enquiry and we will confirm what applies to your part.', link: { href: '/ticket-support', label: 'Raise a ticket' } },
  { c: 'quality', q: 'What should I do if a delivered part is rejected?', a: 'Raise a Quality concern ticket with the part number, lot or batch, quantity affected, a description of the defect, and photos or inspection reports so we can start containment quickly.', link: { href: '/ticket-support', label: 'Report a quality concern' } },
  { c: 'quality', q: 'How do you drive continuous improvement?', a: 'We run structured improvement initiatives on defect prevention, waste reduction, employee engagement and resource optimisation across our supply chain.' },

  // ── Working with us
  { c: 'work', q: 'How do I request a quotation?', a: 'Use the contact form or raise a Quotation / RFQ ticket. Share the part name or number, drawing, material, expected annual volume and timelines.', link: { href: '/contact', label: 'Request a quote' } },
  { c: 'work', q: 'What information do you need to quote?', a: 'A 2D/3D drawing, material and thickness, annual and peak volumes, target start of production, any special finishes or standards, and your delivery location.' },
  { c: 'work', q: 'What are your lead times and minimum order quantities?', a: 'They depend on the part, tooling and process route. Share your requirement and we will give a realistic plan rather than a generic number.', link: { href: '/contact', label: 'Ask our team' } },
  { c: 'work', q: 'Do you support prototypes and development?', a: 'Yes. Our engineers support design review, process planning, simulation and tooling through to industrialisation. Describe your stage in the enquiry and we will suggest the right path.' },
  { c: 'work', q: 'Is my design information kept confidential?', a: 'Confidentiality for all clients is a core commitment. If you need an NDA in place before sharing drawings, mention it in your enquiry.' },
  { c: 'work', q: 'Can you ship internationally?', a: 'Yes. We supply customers across multiple countries and can discuss packaging, documentation and logistics for your destination.' },
  { c: 'work', q: 'How do I become a partner or supplier to TEC?', a: 'Choose Partnership / OEM Supply on the contact form, or email info@tadpoletec.com with your company profile and what you offer.', link: { href: '/contact', label: 'Contact us' } },

  // ── Support
  { c: 'support', q: 'How do I raise a support request?', a: 'Use our ticket system: choose a category, add details and priority, then send it by email. Your ticket is saved in your browser so you can track it.', link: { href: '/ticket-support', label: 'Open ticket support' } },
  { c: 'support', q: 'What if the issue is urgent or stops my line?', a: 'Mark the ticket Critical and also call our team using the numbers on the Contact page, then send the ticket for a written record.', link: { href: '/contact', label: 'Contact page' } },
  { c: 'support', q: 'Can I visit a plant or arrange an audit?', a: 'Please contact us with your preferred plant, dates and purpose, and our team will confirm what can be arranged.', link: { href: '/find-us', label: 'Find a plant' } },
  { c: 'support', q: 'How can I reach the team directly?', a: 'Email info@tadpoletec.com, use the Contact page, or call the numbers listed on the Contact and Find Us pages.' },

  // ── Sustainability
  { c: 'green', q: 'What is TEC\'s approach to sustainability?', a: 'Sustainability is built into our processes, from energy use and material recirculation to water management and carbon-reduction targets. Details and metrics are on our Sustainability page.', link: { href: '/sustainability', label: 'Sustainability' } },
  { c: 'green', q: 'Which environmental standards do you follow?', a: 'ISO 14001 for environmental management, ISO 45001 for health and safety, and EcoVadis-assessed practices.' },
  { c: 'green', q: 'How do you handle scrap and process water?', a: 'Steel offcuts and aluminium scrap are recirculated to approved smelters, and our CED coating lines use closed-loop water systems. See the Sustainability page for current figures.' },

  // ── Careers
  { c: 'careers', q: 'Are you hiring?', a: 'We hire across tool design, production and manufacturing engineering, quality, maintenance and support. See the Careers page for how to apply.', link: { href: '/careers', label: 'Careers' } },
  { c: 'careers', q: 'How do I apply?', a: 'Email your CV and preferred role to info@tadpoletec.com with the subject "Career Application", or follow us on LinkedIn for openings.' },
  { c: 'careers', q: 'Do you offer internships or graduate programmes?', a: 'Please write to us with your institution, discipline and preferred plant. We will confirm what is available.', link: { href: '/contact', label: 'Get in touch' } },
];
