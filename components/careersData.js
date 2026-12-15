export const DEPARTMENTS = ['Tool Design & Tool Room', 'Manufacturing Engineering', 'Production', 'Quality', 'Welding & Automation', 'Surface Treatment', 'Maintenance', 'Supply Chain', 'Business Development'];
export const PLANTS = ['Chennai', 'Pune', 'NCR'];
export const LEVELS = ['Graduate / Trainee', 'Engineer', 'Senior Engineer', 'Manager'];

// Typical role profiles for a stamping, hot stamping, welding and assembly manufacturer. Availability varies; candidates are matched as openings arise.
export const ROLES = [
  { id: 'tool-design', title: 'Press Tool Design Engineer', dept: 'Tool Design & Tool Room', level: 'Engineer', plants: ['Chennai', 'Pune'], exp: '2 to 6 years', tags: ['UG NX', 'AutoForm', 'Progressive dies'],
    about: 'Design cold stamping dies and process layouts for BIW and structural parts, from feasibility to try-out support.',
    does: ['Create die concepts and detailed 3D designs for progressive, transfer and tandem tools', 'Run forming feasibility and springback checks in AutoForm', 'Release drawings and BOMs and support tool try-out and corrections', 'Work with the tool room and production to improve tool life and cycle time'],
    needs: ['Diploma or BE/BTech in Mechanical or Production Engineering', 'Hands-on experience with UG NX or similar CAD and sheet metal die design', 'Understanding of GD&T and press tool standards'] },
  { id: 'hot-die', title: 'Hot Stamping Die Designer', dept: 'Tool Design & Tool Room', level: 'Senior Engineer', plants: ['Pune'], exp: '4 to 8 years', tags: ['Hot stamping', 'Cooling design', 'Simulation'],
    about: 'Design press-hardening dies with cooling channels and trimming concepts for ultra-high-strength parts.',
    does: ['Develop hot stamping die concepts including cooling layouts and wear strategy', 'Use hot forming simulation to validate thermal and forming behaviour', 'Support commissioning on the 1000 T hot stamping press', 'Document lessons learned for future programmes'],
    needs: ['BE/BTech Mechanical or Metallurgy', 'Experience in hot stamping or hot forming dies preferred', 'Strong CAD and simulation fundamentals'] },
  { id: 'tool-room', title: 'VMC Programmer & Machinist', dept: 'Tool Design & Tool Room', level: 'Engineer', plants: ['Chennai'], exp: '2 to 5 years', tags: ['3-axis & 5-axis VMC', 'CAM', 'Die machining'],
    about: 'Programme and run 3-axis and 5-axis VMC machines to machine dies, fixtures and automation parts to tight tolerances.',
    does: ['Prepare CAM programmes and setups for die and fixture components', 'Machine and inspect parts to drawing tolerances', 'Maintain tooling, offsets and machine housekeeping', 'Support die assembly and fitting'],
    needs: ['ITI/Diploma in Mechanical, Tool & Die or similar', 'Experience on VMC machining and CAM', 'Ability to read engineering drawings'] },
  { id: 'proc-stamp', title: 'Process Engineer, Stamping', dept: 'Manufacturing Engineering', level: 'Engineer', plants: ['Chennai', 'NCR'], exp: '2 to 6 years', tags: ['Press lines', 'Cycle time', 'APQP'],
    about: 'Own the stamping process from tool try-out to stable production on progressive, transfer and tandem lines.',
    does: ['Plan press setups, feeding and automation for new parts', 'Run try-outs with the tool room and freeze process parameters', 'Reduce rejections, setup time and scrap through structured problem solving', 'Prepare process documents such as flow charts, control plans and work instructions'],
    needs: ['BE/BTech or Diploma in Mechanical or Production', 'Knowledge of sheet metal forming and press operations', 'Familiarity with APQP, PFMEA and control plans'] },
  { id: 'proc-hot', title: 'Process Engineer, Hot Stamping', dept: 'Manufacturing Engineering', level: 'Senior Engineer', plants: ['Pune'], exp: '4 to 8 years', tags: ['Press hardening', 'Furnace', 'Robot handling'],
    about: 'Run and improve the hot stamping line: furnace, transfer robots, press and quench, to deliver consistent strength and dimensions.',
    does: ['Set and monitor furnace, transfer and quench parameters', 'Correlate simulation to try-out results and tune the process', 'Lead launch of new hot-stamped parts and capacity improvements', 'Work with quality on hardness, microstructure and dimensional checks'],
    needs: ['BE/BTech Mechanical, Metallurgy or Production', 'Experience in hot stamping or heat treatment processes', 'Comfort with data-driven troubleshooting'] },
  { id: 'prod-sup', title: 'Production Supervisor, Press Shop', dept: 'Production', level: 'Engineer', plants: ['Chennai', 'Pune', 'NCR'], exp: '3 to 7 years', tags: ['Shift leadership', 'Safety', '5S'],
    about: 'Lead a shift on the press shop floor, balancing output, quality and safety.',
    does: ['Plan shift targets and manpower against the production schedule', 'Ensure first-piece approval, safe operation and line clearance', 'Drive daily management, 5S and kaizen with operators', 'Escalate and close breakdown and quality issues quickly'],
    needs: ['Diploma or BE in Mechanical or Production', 'Experience in a stamping or fabrication plant', 'Good people leadership and communication'] },
  { id: 'quality-eng', title: 'Quality Engineer, Customer & Supplier', dept: 'Quality', level: 'Engineer', plants: ['Chennai', 'Pune', 'NCR'], exp: '2 to 6 years', tags: ['IATF 16949', 'PPAP', '8D'],
    about: 'Protect customer quality: handle customer concerns, audits and part approvals against IATF 16949 requirements.',
    does: ['Lead 8D and containment for customer complaints', 'Prepare and review PPAP submissions and control plans', 'Support internal, customer and certification audits', 'Use SPC and MSA to keep processes capable'],
    needs: ['BE/BTech or Diploma in Mechanical, Production or Metallurgy', 'Knowledge of IATF 16949 core tools: APQP, FMEA, SPC, MSA, PPAP', 'Strong documentation and problem-solving skills'] },
  { id: 'metrology', title: 'Metrology & CMM Engineer', dept: 'Quality', level: 'Engineer', plants: ['Pune', 'Chennai'], exp: '2 to 5 years', tags: ['CMM', 'Checking fixtures', 'GD&T'],
    about: 'Programme CMMs and validate parts and checking fixtures so measurements can be trusted.',
    does: ['Programme and run CMM inspections for stamped and assembled parts', 'Validate checking fixtures and gauges', 'Maintain calibration plans and measurement system analysis', 'Report dimensional trends to engineering and production'],
    needs: ['Diploma or BE in Mechanical', 'Experience with CMM programming and GD&T', 'Attention to detail and data discipline'] },
  { id: 'weld-eng', title: 'Welding & Robotics Engineer', dept: 'Welding & Automation', level: 'Senior Engineer', plants: ['Chennai', 'NCR'], exp: '4 to 8 years', tags: ['Robotic MIG', 'Spot welding', 'Fixtures'],
    about: 'Programme and improve robotic MIG and resistance welding cells for sunroof frames, BIW assemblies and seat parts.',
    does: ['Programme and optimise robotic welding paths and parameters', 'Specify and validate welding fixtures with the tool room', 'Reduce weld defects and cycle time with data and trials', 'Train technicians and maintain weld quality standards'],
    needs: ['BE/BTech or Diploma in Mechanical, Production or Mechatronics', 'Experience with robotic welding (Fanuc, Yaskawa, ABB or similar)', 'Knowledge of MIG, spot and projection welding'] },
  { id: 'spm', title: 'Automation & SPM Design Engineer', dept: 'Welding & Automation', level: 'Senior Engineer', plants: ['Chennai'], exp: '4 to 8 years', tags: ['SPM', 'SolidWorks', 'Pneumatics'],
    about: 'Design special purpose machines and assembly automation that make our lines faster and more repeatable.',
    does: ['Concept and detail design of SPMs, assembly stations and fixtures', 'Select pneumatic, servo and sensing components', 'Support build, commissioning and handover to production', 'Continuously improve existing automation'],
    needs: ['BE/BTech Mechanical or Mechatronics', 'SolidWorks or UG NX, plus pneumatics and PLC basics', 'Experience in automation or assembly line design'] },
  { id: 'coating', title: 'Surface Treatment Engineer (CED / Anodizing)', dept: 'Surface Treatment', level: 'Engineer', plants: ['Chennai'], exp: '2 to 6 years', tags: ['CED', 'Anodizing', 'Effluent'],
    about: 'Control chemical processes on automatic CED, anodizing and Teflon coating lines for corrosion-resistant finishes.',
    does: ['Monitor bath chemistry, film thickness and process parameters', 'Run salt spray, adhesion and thickness tests', 'Improve first-pass yield and reduce rework', 'Support effluent treatment and environmental compliance'],
    needs: ['BSc Chemistry or BE/Diploma in Chemical, Metallurgy or Mechanical', 'Experience in electroplating, CED or anodizing preferred', 'Awareness of ISO 14001 practices'] },
  { id: 'maint', title: 'Maintenance Engineer, Presses & Automation', dept: 'Maintenance', level: 'Engineer', plants: ['Chennai', 'Pune'], exp: '3 to 7 years', tags: ['Hydraulics', 'PLC', 'TPM'],
    about: 'Keep large presses, robots and furnaces reliable through preventive maintenance and fast breakdown response.',
    does: ['Run preventive and predictive maintenance plans', 'Diagnose hydraulic, electrical and PLC faults on presses and automation', 'Track MTBF, MTTR and spares to reduce downtime', 'Support TPM and safety initiatives'],
    needs: ['Diploma or BE in Mechanical, Electrical or Mechatronics', 'Experience with presses, hydraulics and PLC systems', 'Strong troubleshooting mindset'] },
  { id: 'scm', title: 'Supply Chain & Logistics Executive', dept: 'Supply Chain', level: 'Engineer', plants: ['Pune', 'NCR', 'Chennai'], exp: '2 to 5 years', tags: ['Planning', 'Dispatch', 'ERP'],
    about: 'Plan material flow and customer dispatches so that parts arrive on time and in full.',
    does: ['Plan raw material and coil requirements against schedules', 'Coordinate dispatch, packaging and transport with customers', 'Track inventory and delivery performance in the ERP', 'Resolve shortages and expedite critical items'],
    needs: ['Graduate in any discipline, preferably with supply chain or engineering background', 'Experience in automotive supply chain preferred', 'Good Excel and ERP skills'] },
  { id: 'bd', title: 'Business Development Manager, Automotive Components', dept: 'Business Development', level: 'Manager', plants: ['Chennai', 'Pune', 'NCR'], exp: '8 to 14 years', tags: ['OEM & Tier-1', 'RFQ', 'Costing'],
    about: 'Grow our customer base across OEMs and Tier-1s with stamping, hot stamping, sunroof and seat component solutions.',
    does: ['Develop relationships and new programmes with OEMs and Tier-1 suppliers', 'Own RFQ response with engineering, costing and tooling teams', 'Translate customer needs into feasible, profitable proposals', 'Track programme launches and customer satisfaction'],
    needs: ['BE/BTech with MBA preferred', 'Proven experience selling automotive components or tooling', 'Strong commercial and negotiation skills'] },
  { id: 'trainee', title: 'Graduate Engineer Trainee (Mechanical / Production)', dept: 'Manufacturing Engineering', level: 'Graduate / Trainee', plants: ['Chennai', 'Pune', 'NCR'], exp: 'Fresh graduates', tags: ['Learning', 'Rotation', 'Mentoring'],
    about: 'Start your career on a real shop floor, learning stamping, welding, tooling and quality side by side with experienced engineers.',
    does: ['Rotate through tool room, press shop, welding and quality', 'Shadow engineers on launches and problem-solving projects', 'Own a small improvement project and present results', 'Build a foundation in IATF 16949 systems'],
    needs: ['BE/BTech or Diploma in Mechanical, Production, Mechatronics or Metallurgy', 'Curiosity, discipline and willingness to work on the shop floor'] },
];

export const STATS = [
  { v: '240+', l: 'Skilled professionals' },
  { v: '3', l: 'Plant regions: Chennai, Pune, NCR' },
  { v: '1200 T', l: 'Largest tandem press line' },
  { v: '1500 MPa', l: 'Hot stamping capability' },
];

export const TECH = ['1000 T hot stamping press', 'Tandem press lines to 1200 T', 'Robotic MIG & resistance welding', 'AutoForm simulation', 'UG NX & SolidWorks', '3D laser cutting', '7-axis wire & 5-axis pipe bending', 'CED, anodizing & Teflon lines'];

export const VALUES = [
  { t: 'Quality & reliability', d: 'IATF 16949 and ISO-certified systems; we do not compromise on what leaves the plant.' },
  { t: 'Innovation & technology', d: 'Simulation, robotics and in-house tooling mean you work with modern manufacturing tools.' },
  { t: 'People first', d: 'Our 240+ professionals are the backbone of everything we deliver, and we invest in them.' },
  { t: 'Customer-centric', d: 'You work close to customers from design and process planning through to industrialisation.' },
  { t: 'Responsibility', d: 'Environmental and safety standards (ISO 14001, ISO 45001) are part of daily work.' },
  { t: 'Continuous improvement', d: 'Structured initiatives on defect prevention, waste reduction and engagement across the supply chain.' },
];

export const STEPS = [
  { t: 'Apply', d: 'Send your CV for a role, or register interest in the talent pool.' },
  { t: 'Screening', d: 'Our HR and the hiring manager review fit with your skills and location.' },
  { t: 'Discussion', d: 'A technical and cultural conversation with the team you would join.' },
  { t: 'Offer', d: 'We confirm role, plant and joining details.' },
];
