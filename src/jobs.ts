import type { ComponentType } from 'react';
import { BuildingDemo } from './demos/BuildingDemo';
import { LoanDemo } from './demos/LoanDemo';
import { PensionDemo } from './demos/PensionDemo';
import { ScheduleDemo } from './demos/ScheduleDemo';
import { TripsDemo } from './demos/TripsDemo';

export const SKILLS = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Redux', 'React Query', 'REST APIs', 'GraphQL', 'AWS', 'Docker', 'Playwright'] as const;
export type Skill = (typeof SKILLS)[number];

// The timeline runs from the start of the first year to the start of the last.
export const FIRST_YEAR = 2020;
export const LAST_YEAR = 2027;

export interface JobEntry {
  id: string;
  short: string;
  about: string;
  title: string;
  role: string;
  when: string;
  tech: string;
  story: string[];
  points: string[];
  caption: string;
  Demo: ComponentType;
  skills: Skill[];
  // Years as decimals, for the timeline.
  from: number;
  to: number;
  // Where the timeline label goes when it doesn't fit after its bar.
  label?: 'mid' | 'late';
  // The demo takes the full width.
  wide?: boolean;
}

export const jobs: JobEntry[] = [
  {
    id: 'wipro',
    short: 'Wipro',
    about: 'Pensions for Phoenix Group',
    title: 'An online account for pensions, savings and life insurance',
    role: 'Senior Software Engineer, Wipro',
    when: 'Dec 2025 to Nov 2026, Mumbai',
    tech: 'React, Next.js, TypeScript, Node.js, GraphQL, AWS, Docker, Playwright',
    story: [
      'ReAssure Now is the secure online account of ReAssure, a UK company in Standard Life plc, formerly Phoenix Group. Customers check what their policy is worth now and could be worth later, switch funds, read documents and send secure messages. Advisers see the same details for their clients.',
      'I built features for contributions, withdrawals, fund switches, and beneficiary and address details in React, TypeScript and GraphQL.',
    ],
    points: [
      'Added real-time updates with AWS AppSync subscriptions and Apollo Client.',
      'Strengthened sign-in by moving multi-factor verification to AppSync.',
      'Worked on moving the end-to-end tests from TestCafe to Playwright, and on the move to AWS serverless.',
    ],
    caption: "Switch funds on the phone. The adviser's screen follows as the update arrives. Sample figures.",
    Demo: PensionDemo,
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'AWS', 'Docker', 'Playwright'],
    from: 2025.92,
    to: 2026.9,
    label: 'late',
  },
  {
    id: 'albilad',
    short: 'Al-Bilad Arabia',
    about: "Saudi Aramco's smart city",
    title: 'Finding any room, machine or repair in a smart city',
    role: 'Frontend Engineer, Al-Bilad Arabia',
    when: 'May 2025 to Sep 2025, Saudi Arabia (remote), full-time contract',
    tech: 'React, REST APIs, Archibus, Cordova',
    story: ["A'amer is Saudi Aramco's smart-city and facilities management platform. I designed and built a modular, reusable React add-on for its facilities workflows."],
    points: [
      'Built lookups for equipment, spaces and maintenance records.',
      'Kept the add-on in sync with the core modules through Archibus Workflow Rules and REST APIs.',
      'Packaged the app with Cordova for hybrid deployment.',
    ],
    caption: 'Choose a lookup, then a result, and the building shows you where it is.',
    Demo: BuildingDemo,
    skills: ['React', 'REST APIs'],
    from: 2025.37,
    to: 2025.75,
    label: 'late',
  },
  {
    id: 'neosoft',
    short: 'NeoSOFT',
    about: 'Lending for Moneycontrol',
    title: 'Loan pages that load about 30% faster',
    role: 'Software Engineer, NeoSOFT',
    when: 'Nov 2023 to May 2025, Mumbai',
    tech: 'React, Next.js, TypeScript, Node.js, Express, React Query',
    story: ['MoneyControlPay is a fintech lending platform for Moneycontrol, part of Network18. I led its React and Next.js feature development: dynamic loan applications, EMI calculators and API-driven validation.'],
    points: [
      'Cut page load times by about 30% with server-side rendering and code-splitting.',
      'Built and maintained the Node.js and Express APIs for sign-in and financial transactions.',
      'Optimized API calls with React Query and caching.',
    ],
    caption: "A working EMI calculator. Each bar is one month's payment.",
    Demo: LoanDemo,
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'React Query', 'REST APIs'],
    from: 2023.85,
    to: 2025.35,
    label: 'mid',
  },
  {
    id: 'laminaar',
    short: 'Laminaar',
    about: 'Aviation scheduling',
    title: 'The schedule board behind flights and crews',
    role: 'Software Engineer (React.js), Laminaar Aviation Infotech',
    when: 'May 2022 to Oct 2023, Mumbai',
    tech: 'React, Redux',
    story: ['ARMS 2.8 is an aviation resource management system. I built a custom Gantt-chart library for its flight and crew scheduling, with few dependencies. After a year on contract through CBSI, Laminaar hired me directly.'],
    points: [
      'Created and maintained arms_ui, a shared React component library that standardized the interface across aviation products.',
      'Built real-time scheduling dashboards on live operational data.',
      'Delivered the Common Admin and Form Builder modules, with complex form rules in Redux.',
    ],
    caption: 'Drag a flight to another time or aircraft, or focus one and use the arrow keys. Aircraft need 30 minutes between flights.',
    Demo: ScheduleDemo,
    skills: ['React', 'Redux'],
    from: 2022.37,
    to: 2023.81,
    wide: true,
  },
  {
    id: 'techmodulus',
    short: 'TechModulus',
    about: 'Booking and e-commerce',
    title: 'Booking sites that make the right trip easy to find',
    role: 'Software Engineer, TechModulus',
    when: 'Apr 2020 to May 2022, Mumbai',
    tech: 'React, Next.js, Redux, Node.js, Express',
    story: ['I built Travella and other booking, e-commerce and edtech platforms in React, Redux and Next.js, with advanced filtering, sorting and search.'],
    points: [
      'Cut page load times by about 25% through code-splitting and lazy loading.',
      'Built Node.js and Express APIs for inventory and order management.',
      'Integrated payment, shipping and analytics services.',
    ],
    caption: 'Filter, sort or search, and watch the cards find their new places.',
    Demo: TripsDemo,
    skills: ['React', 'Next.js', 'Node.js', 'Redux', 'REST APIs'],
    from: 2020.25,
    to: 2022.37,
  },
];
