export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'Flame' | 'ShieldCheck' | 'FlaskConical' | 'Factory';
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'foundry-metallurgy',
    title: 'FOUNDRY & METALLURGY',
    iconName: 'Flame',
    skills: [
      'Aluminium Casting',
      'Bronze Casting',
      'Aluminium Melting',
      'Bronze Melting',
      'Pep-set / No-Bake Moulding',
      'Foundry Operations',
    ],
  },
  {
    id: 'quality-inspection',
    title: 'QUALITY & INSPECTION',
    iconName: 'ShieldCheck',
    skills: [
      'Quality Assurance',
      'Quality Control',
      'Visual Inspection',
      'Dimensional Inspection',
      'Quality Inspection',
      'Process Monitoring',
    ],
  },
  {
    id: 'laboratory-testing',
    title: 'LABORATORY & TESTING',
    iconName: 'FlaskConical',
    skills: [
      'Chemical Composition Analysis',
      'Optical Emission Spectrometer Analysis',
      'Mechanical Testing',
      'Sand Laboratory Testing',
      'Metallurgical Testing',
    ],
  },
  {
    id: 'production-operations',
    title: 'PRODUCTION & OPERATIONS',
    iconName: 'Factory',
    skills: [
      'Production Planning',
      'Assembly',
      'Machining',
      'Dispatch Management',
      'Packing',
      'Documentation',
      'Data Entry',
    ],
  },
];
