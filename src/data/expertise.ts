import expFoundryOpsImg from '../assets/images/exp-foundry-ops.jpg';
import expQaInspectionImg from '../assets/images/exp-qa-inspection.jpg';
import expChemicalAnalysisImg from '../assets/images/exp-chemical-analysis.jpg';
import expMechanicalTestingImg from '../assets/images/exp-mechanical-testing.jpg';
import expSandLabImg from '../assets/images/exp-sand-lab.jpg';
import expProductionImg from '../assets/images/exp-production.jpg';

import indNonFerrousCastingImg from '../assets/images/ind-nonferrous-casting.jpg';
import indMeltingImg from '../assets/images/ind-melting.jpg';
import indMouldingImg from '../assets/images/ind-moulding.jpg';
import indTestingImg from '../assets/images/ind-testing.jpg';
import indInspectionImg from '../assets/images/ind-inspection.jpg';
import indAutomotiveImg from '../assets/images/ind-automotive.jpg';

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  skills: string[];
  image: string;
  imageAlt: string;
}

export interface IndustrialExposureItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const expertiseItems: ExpertiseItem[] = [
  {
    id: 'foundry-operations',
    title: 'Foundry Operations',
    description:
      'Experience in non-ferrous foundry production, aluminium and bronze melting and moulding operations.',
    skills: [
      'Aluminium Melting',
      'Bronze Melting',
      'Pep-set / No-Bake Moulding',
      'Foundry Operations',
    ],
    image: expFoundryOpsImg,
    imageAlt: 'Industrial molten metal pouring during foundry casting operations',
  },
  {
    id: 'quality-assurance',
    title: 'Quality Assurance & Control',
    description:
      'Practical experience in monitoring product quality, identifying defects and maintaining inspection standards.',
    skills: [
      'Quality Assurance',
      'Quality Control',
      'Visual Inspection',
      'Dimensional Inspection',
      'Process Monitoring',
    ],
    image: expQaInspectionImg,
    imageAlt: 'Precision caliper dimensional inspection of a machined brass component',
  },
  {
    id: 'chemical-analysis',
    title: 'Chemical Analysis',
    description:
      'Experience in chemical composition testing and metallurgical analysis of casting materials.',
    skills: [
      'Chemical Composition Analysis',
      'Optical Emission Spectrometer',
      'Metal Testing',
      'Material Verification',
    ],
    image: expChemicalAnalysisImg,
    imageAlt: 'Spectrometry and analytical calibration laboratory equipment',
  },
  {
    id: 'mechanical-testing',
    title: 'Mechanical Testing',
    description:
      'Experience with mechanical testing activities used to assess the quality and performance of manufactured components.',
    skills: ['Mechanical Testing', 'Material Inspection', 'Quality Evaluation'],
    image: expMechanicalTestingImg,
    imageAlt: 'Mechanical tensile testing grips holding a metal test specimen',
  },
  {
    id: 'sand-laboratory',
    title: 'Sand Laboratory',
    description:
      'Experience in foundry sand laboratory activities supporting moulding quality and production consistency.',
    skills: ['Sand Laboratory Testing', 'Moulding Process', 'Foundry Sand Quality'],
    image: expSandLabImg,
    imageAlt: 'Foundry sand mould cope and drag assembly with sand cores',
  },
  {
    id: 'production-manufacturing',
    title: 'Production & Manufacturing',
    description:
      'Previous experience in automotive component manufacturing, production assembly, machining and operational activities.',
    skills: [
      'Production Operations',
      'Assembly',
      'Machining',
      'Production Planning',
      'Dispatch',
      'Documentation',
    ],
    image: expProductionImg,
    imageAlt: 'Automated automotive manufacturing and assembly production line',
  },
];

export const industrialExposureItems: IndustrialExposureItem[] = [
  {
    id: 'non-ferrous-casting',
    title: 'Non-Ferrous Metal Casting',
    description:
      'Practical exposure to industrial non-ferrous casting workflows, from mould preparation and pouring through solidification and fettling.',
    image: indNonFerrousCastingImg,
    imageAlt: 'Foundry metal casting process showing molten alloy pouring',
  },
  {
    id: 'aluminium-bronze-melting',
    title: 'Aluminium & Bronze Melting',
    description:
      'Hands-on involvement in furnace charging, melt temperature control, and alloy preparation for aluminium and bronze castings.',
    image: indMeltingImg,
    imageAlt: 'Industrial metal melting and die casting furnace equipment',
  },
  {
    id: 'pepset-moulding',
    title: 'Pep-set / No-Bake Moulding',
    description:
      'Operational familiarity with chemical-bonded Pep-set / No-Bake moulding lines, core setting, and mould quality verification.',
    image: indMouldingImg,
    imageAlt: 'Foundry workers handling moulds and molten metal in a casting facility',
  },
  {
    id: 'chemical-mechanical-testing',
    title: 'Chemical & Mechanical Testing',
    description:
      'Routine verification of alloy chemistry via Optical Emission Spectrometry alongside tensile and mechanical property evaluation.',
    image: indTestingImg,
    imageAlt: 'Universal mechanical testing machine in an industrial materials laboratory',
  },
  {
    id: 'foundry-quality-inspection',
    title: 'Foundry Quality Inspection',
    description:
      'Systematic visual and dimensional inspection of raw and machined castings to identify surface or dimensional non-conformances.',
    image: indInspectionImg,
    imageAlt: 'Dial caliper precision measuring instrument for dimensional quality control',
  },
  {
    id: 'automotive-assembly',
    title: 'Automotive Assembly & Manufacturing',
    description:
      'Foundational shop-floor experience in high-volume automotive suspension and brake component assembly, machining, and line inspection.',
    image: indAutomotiveImg,
    imageAlt: '5-axis CNC machining centre for precision industrial component manufacturing',
  },
];
