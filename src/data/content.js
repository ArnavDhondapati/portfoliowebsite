/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ARNAV DONDAPATI — PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Arnav Dondapati',
  firstName: 'Arnav',
  initials: 'AD',
  role: 'B.Tech ECE Student | Embedded & Hardware Developer',

  headline: [
    { text: 'BUILDING' },
    { text: 'IDEAS', accent: true, rest: ' INTO' },
    { text: 'REALITY.' },
  ],

  intro:
    'I turn curiosity into working systems — from embedded and IoT hardware to the software that gives it a brain.',

  status: {
    available: true,
    label: 'Open to internships & hardware/IoT collaborations',
  },

  photo: '/images/profile.png',
  photoAlt: 'Portrait of Arnav Dondapati',

  resume: '/resume.pdf',

  email: 'arnavdhondapati@gmail.com',

  socials: {
    github: 'https://github.com/ArnavDhondapati',
    linkedin: 'https://www.linkedin.com/in/arnav-dondapati-498b93424',
    instagram: 'https://www.instagram.com/samuuuu_6',
  },
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  statement:
    'I’m a 2nd-year B.Tech Electronics and Communication Engineering student at HITAM who enjoys taking an idea all the way from a circuit sketch to working hardware on the desk.',
  body: 'My work sits at the intersection of embedded systems, wireless power, and practical automation. Whether designing inductive charging hardware, building ESP32-controlled rovers, or prototyping AI-driven tools during hackathons, I focus on engineering reliable systems that solve real-world physical and operational problems.',
  details: [
    { label: 'Degree', value: 'B.Tech' },
    { label: 'Specialization', value: 'Electronics & Communication Engineering (ECE)' },
    { label: 'University', value: 'Hyderabad Institute of Technology and Management (HITAM)' },
    { label: 'Current year', value: '2nd Year (2025 – 2029)' },
    {
      label: 'Technical interests',
      value: 'Embedded systems, IoT, wireless power, web development, AI',
    },
    {
      label: 'Career goals',
      value: 'Designing intelligent embedded hardware and connected IoT systems',
    },
  ],
  stats: [
    { label: 'Projects Completed', value: 3 },
    { label: 'Technologies Explored', value: 14 },
    { label: 'Certifications', value: 1 },
    { label: 'Hackathons Participated', value: 1 },
  ],
}

export const skills = [
  {
    category: 'Programming Languages',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    category: 'Embedded & Hardware',
    items: ['ESP32', 'ESP-NOW', 'Wireless Power Transfer (WPT)', 'PWM Motor Control', 'PCB & Circuit Design', 'IoT'],
  },
  {
    category: 'Frontend & Web',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    category: 'Backend & AI',
    items: ['Node.js', 'Express', 'REST APIs', 'AI Agents'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Figma'],
  },
]

export const projects = [
  {
    slug: 'helping-hands-gardener',
    title: 'Helping Hands to Gardener',
    subtitle: 'Remote-Controlled Motorized Hose Reel & Rover System',
    category: 'Embedded & IoT',
    year: '2026',
    role: 'Prototype Design & Hardware Lead',
    description:
      'An ESP32 and ESP-NOW powered remote vehicle with a motorized rotating pipe reel that eliminates physical strain and hose tangling during campus gardening.',
    tech: ['ESP32', 'Embedded C', 'ESP-NOW', 'PWM Motor Driver', 'Gear Motors'],
    image: '/images/gardener.png',
    github: 'https://github.com/ArnavDhondapati',
    demo: '',
    overview:
      'Built as a Project-Based Learning (PBL) engineering solution aligned with UN SDG 3 (Good Health and Well-being), Helping Hands to Gardener automates the transport, extension, and retraction of heavy water pipes across large green spaces.',
    sections: [
      {
        heading: 'The problem',
        body: 'Gardeners face significant physical fatigue, back strain, and time loss while manually dragging, untangling, and carrying long, heavy water hoses across expansive campus lawns.',
      },
      {
        heading: 'The approach',
        body: 'Designed a dual-unit transmitter-receiver architecture using ESP32 microcontrollers communicating over low-latency ESP-NOW packets. Analog joystick inputs map to PWM signals driving a 4-wheel chassis alongside a bidirectional motorized hose reel with built-in failsafe motor cutoffs.',
      },
      {
        heading: 'The outcome',
        body: 'Completed mechanical chassis prototyping and hardware integration, delivering wireless hose deployment and tangle-free retraction that improves watering efficiency and operator safety.',
      },
    ],
  },
  {
    slug: 'wireless-power-transmission',
    title: 'Wireless Power Transmission (WPT)',
    subtitle: 'Wearable Inductive Charging System for Tactical Gear',
    category: 'Hardware',
    year: '2025 – 2026',
    role: 'Hardware & Circuit Designer',
    description:
      'An inductive wireless power transfer architecture designed to charge soldier-worn radios, GPS units, and sensors without exposed cables or battery swaps.',
    tech: ['Inductive Coils', 'BMS', 'Rectifier & Tuning Circuits', 'Thermal Sensors', 'PCB Design'],
    image: '/images/wpt.png',
    github: 'https://github.com/ArnavDhondapati',
    demo: '',
    overview:
      'Developed as an ECE course project at HITAM, this system integrates resonant transmitter and receiver coils with regulated battery management to enable cable-free power delivery across wearable tactical vests and docking stations.',
    sections: [
      {
        heading: 'The problem',
        body: 'Field personnel rely on mission-critical electronics—radios, night-vision optics, GPS, and health sensors—where conventional cables snag or fail and frequent battery replacements create operational downtime.',
      },
      {
        heading: 'The approach',
        body: 'Engineered an inductive coupling stage pairing transmitter coils and tuning capacitors with receiver coils, high-efficiency rectifier circuits, lithium Battery Management Systems (BMS), and thermal monitoring sensors for safe low-power transfer.',
      },
      {
        heading: 'The outcome',
        body: 'Validated multi-device wireless charging topology suitable for vest-to-gear and vehicle-seat-to-vest power transfer, reducing connector wear and battery carry weight.',
      },
    ],
  },
  {
    slug: 'validate-ai',
    title: 'ValidateAI',
    subtitle: 'Evidence-Driven Startup Idea Validation Agent',
    category: 'AI / Agents',
    year: '2026',
    role: 'Developer',
    description:
      'An AI agent that evaluates startup concepts against structured market evidence rather than assumptions.',
    tech: ['Python', 'JavaScript', 'AI Agents', 'REST APIs'],
    image: '/images/project-1.svg',
    github: 'https://github.com/ArnavDhondapati',
    demo: '',
    overview:
      'ValidateAI automates early-stage startup research by gathering market signals, competitor context, and feasibility indicators to produce structured validation reports.',
    sections: [
      {
        heading: 'The problem',
        body: 'Early-stage builders often spend weeks developing ideas based on intuition without systematically checking market demand or existing alternatives.',
      },
      {
        heading: 'The approach',
        body: 'Built an agentic workflow that breaks a raw startup pitch into testable hypotheses and synthesizes evidence-backed pros, risks, and validation steps.',
      },
      {
        heading: 'The outcome',
        body: 'Delivered a functional validation assistant capable of turning rough product concepts into structured feasibility assessments.',
      },
    ],
  },
]

export const journey = [
  {
    kind: 'Education',
    when: '2025 — 2029',
    title: 'B.Tech — Electronics & Communication Engineering',
    org: 'Hyderabad Institute of Technology and Management (HITAM)',
    body: 'Relevant coursework & labs',
    tags: ['Digital Logic Design', 'Signals & Systems', 'Analog Electronic Circuits', 'Project-Based Learning (PBL)'],
  },
  {
    kind: 'Hackathon',
    when: 'October 2026',
    title: 'AI HACK × MRDU 2K26 — 24-Hour Hackathon',
    org: 'Malla Reddy (MR) Deemed to be University & Trizen Community, Hyderabad',
    body: 'Participated in an intensive 24-hour AI and software build sprint, collaborating under tight deadlines to prototype and pitch functional solutions.',
  },
]

export const services = [
  {
    title: 'Embedded Systems & IoT',
    body: 'Getting hardware to sense, decide and talk — ESP32 firmware, wireless protocols, sensors and motor control.',
  },
  {
    title: 'Hardware & Power Prototyping',
    body: 'Designing inductive power transfer circuits, BMS integrations, and practical electromechanical systems.',
  },
  {
    title: 'Web Development',
    body: 'Fast, responsive interfaces with React on the front and Node.js behind them.',
  },
  {
    title: 'Artificial Intelligence',
    body: 'Exploring agents and models that turn data and evidence into useful decisions.',
  },
  {
    title: 'Software Development',
    body: 'Clean, readable code in C, C++, Python, Java and JavaScript, version-controlled through Git.',
  },
  {
    title: 'Problem Solving',
    body: 'Breaking complex physical and software challenges into small, testable pieces and iterating from prototype to working build.',
  },
]