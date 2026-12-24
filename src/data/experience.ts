export interface ExperienceEntry {
  id: string;
  company: string;
  initials: string;
  period: string;
  designation: string;
  division?: string;
  department?: string;
  location?: string;
  isCurrent?: boolean;
  description?: string;
  responsibilities: string[];
  highlight?: string;
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'aqua-group',
    company: 'AQUA Group – Aquasub Engineering',
    initials: 'AQ',
    period: 'November 2020 – Present',
    designation: 'Senior Quality Assurance / Quality Control Engineer',
    division: 'Foundry Division – Non-Ferrous',
    location: 'Coimbatore, Tamil Nadu',
    isCurrent: true,
    description:
      'Working in non-ferrous foundry quality assurance and production operations, specialising in aluminium and bronze casting processes.',
    responsibilities: [
      'Quality assurance and quality control.',
      'Chemical composition analysis.',
      'Optical Emission Spectrometer testing.',
      'Mechanical testing.',
      'Foundry sand laboratory testing.',
      'Visual inspection.',
      'Dimensional inspection.',
      'Aluminium melting operations.',
      'Bronze melting operations.',
      'Pep-set / No-Bake moulding operations.',
      'Production process monitoring.',
    ],
    highlight:
      'Hands-on experience in foundry moulding and non-ferrous metal melting operations.',
  },
  {
    id: 'g-max',
    company: 'G-Max Chemical Solutions Private Limited',
    initials: 'GM',
    period: 'October 2019 – October 2020',
    designation: 'Production Engineer',
    description:
      'Worked in production planning, operational coordination and dispatch activities.',
    responsibilities: [
      'Production planning.',
      'Dispatch management.',
      'Chemical manufacturing operations.',
      'Packing.',
      'Data entry.',
      'Documentation.',
    ],
  },
  {
    id: 'kyb',
    company: 'KYB Motorcycle Suspension India Private Limited',
    initials: 'KY',
    period: 'August 2018 – August 2019',
    designation: 'Assembler',
    description:
      'Worked across assembly, quality inspection, and non-ferrous foundry operations, gaining practical exposure to automotive component manufacturing and metal-casting processes.',
    responsibilities: [
      'Assembly and production operations.',
      'Quality inspection and visual checking.',
      'Foundry operations.',
    ],
  },
  {
    id: 'brakes-india',
    company: 'Brakes India',
    initials: 'BI',
    period: 'June 2018 – July 2018',
    designation: 'Assembler',
    department: 'Production',
    responsibilities: [
      'Assembly operations.',
      'Production activities.',
    ],
  },
];
