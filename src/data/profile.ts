export interface EducationQualification {
  id: string;
  qualification: string;
  institution?: string;
  duration: string;
  metrics: string[];
}

export const profile = {
  name: 'SUHANDHAN S V',
  shortName: 'Suhandhan S V',
  designation: 'Senior Quality Assurance / Quality Control Engineer',
  totalExperience: '8+ Years',
  experienceSpan: '2018 – Present',
  currentOrganisation: 'AQUA Group – Aquasub Engineering',
  currentSpecialisation: 'Non-Ferrous Foundry Quality Assurance and Operations',
  professionalFocus:
    'Aluminium and Bronze Casting | Chemical Analysis | Mechanical Testing | Foundry Operations | Production Quality Control',
  location: 'Coimbatore, Tamil Nadu, India',
  linkedinUrl: 'https://linkedin.com/in/suhandhan-s-v-7b32562a3',
  contact: {
    email: 'sugandhan24@gmail.com',
    emailHref: 'mailto:sugandhan24@gmail.com',
    phone: '+91 8940870597',
    phoneHref: 'tel:+918940870597',
  },
};

export const educationQualifications: EducationQualification[] = [
  {
    id: 'be-mechanical',
    qualification: 'Bachelor of Engineering (B.E.) – Mechanical Engineering',
    institution: 'Karpagam Academy of Higher Education, Coimbatore',
    duration: '2020–2023',
    metrics: ['CGPA: 8.2'],
  },
  {
    id: 'diploma-mechanical',
    qualification: 'Diploma in Mechanical Engineering',
    institution: 'Theni Kammavar Sangam Polytechnic College',
    duration: '2017–2018',
    metrics: ['Percentage: 83%'],
  },
  {
    id: 'hsc',
    qualification: 'Higher Secondary Certificate (HSC)',
    duration: '2015–2016',
    metrics: ['Marks: 839 / 1200', 'Percentage: 69.92%'],
  },
];

export const heroContent = {
  eyebrow: 'MECHANICAL ENGINEER | FOUNDRY QUALITY PROFESSIONAL',
  headingLine1: 'Precision in Every Process.',
  headingLine2: 'Quality in Every Casting.',
  supportingText:
    'Mechanical Engineering professional with 8+ years of hands-on experience in non-ferrous foundry operations, quality assurance, aluminium and bronze casting, metallurgical testing and production management.',
  capabilities: [
    { index: '01', label: 'Foundry Operations' },
    { index: '02', label: 'Quality Assurance' },
    { index: '03', label: 'Metallurgical Testing' },
  ],
};

export const summaryContent = {
  heading: 'Engineering Experience Built on Precision',
  paragraphs: [
    'I am a Mechanical Engineer with 8+ years of experience across non-ferrous foundry quality assurance, manufacturing operations and production environments.',
    'My professional experience includes aluminium and bronze casting, chemical composition analysis, mechanical testing, optical emission spectrometer analysis, foundry sand testing, visual inspection and dimensional inspection.',
    'I also have practical experience managing Pep-set / No-Bake moulding operations and aluminium and bronze melting processes.',
    'Throughout my career, I have worked across production, assembly, manufacturing quality and operational activities, developing a practical understanding of industrial processes and quality requirements.',
  ],
  metrics: [
    { value: '8+ Years', label: 'Professional Experience' },
    { value: '2', label: 'Core Casting Materials' },
    { value: '4', label: 'Organisations' },
    { value: '3', label: 'Core Expertise Areas' },
  ],
};
