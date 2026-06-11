import { BACKEND_SKILLS, FRONTEND_SKILLS } from './tech-skills';

export const PROJECT_CATEGORY = {
  ALL: 'all',
  FULL_STACK: 'full-stack',
  OPEN_SOURCE: 'open-source',
};

export const TABS = [
  {
    label: 'All',
    value: PROJECT_CATEGORY.ALL,
    icon: 'fluent:tab-desktop-20-regular',
  },
  {
    label: 'Full Stack',
    value: PROJECT_CATEGORY.FULL_STACK,
    icon: 'bx:code-block',
  },
  {
    label: 'Open Source',
    value: PROJECT_CATEGORY.OPEN_SOURCE,
    icon: 'fluent-mdl2:open-source',
  },
];

const getSkillByLabel = (skills, techLabel) => skills.find(({ label }) => label === techLabel);

export const PROJECTS = [
  {
    imgSrc: '/swiftcart.png',
    title: 'Full-Stack E-Commerce Web Application (MERN)',
    techIcons: [
      getSkillByLabel(FRONTEND_SKILLS, 'React.js'),
      getSkillByLabel(FRONTEND_SKILLS, 'Material UI (mui)'),
      {
        label: 'Context API',
        icon: 'logos:react',
      },
      getSkillByLabel(FRONTEND_SKILLS, 'React Router'),
      getSkillByLabel(BACKEND_SKILLS, 'Node.js'),
      getSkillByLabel(BACKEND_SKILLS, 'Express (Node.js Framework)'),
      getSkillByLabel(BACKEND_SKILLS, 'Mongodb'),
    ],
    description:
      'A production-ready E-Commerce platform built using the MERN stack, designed to replicate a real-world online shopping system. The application supports end-to-end user journeys, secure transactions, and a powerful admin control system.',
    repoLink: 'https://github.com/Eramfatima2004/SwiftCart.git',
    sourceLink: '',
    category: [PROJECT_CATEGORY.FULL_STACK, PROJECT_CATEGORY.OPEN_SOURCE],
  },
  {
    imgSrc: '/summarization_hub.png',
    title: 'Summarization Hub',
    techIcons: [
      getSkillByLabel(FRONTEND_SKILLS, 'HTML'),
      getSkillByLabel(FRONTEND_SKILLS, 'CSS'),
      getSkillByLabel(FRONTEND_SKILLS, 'Javascript'),
      getSkillByLabel(BACKEND_SKILLS, 'Node.js'),
      getSkillByLabel(BACKEND_SKILLS, 'Express (Node.js Framework)'),
      {
        label: 'Google Gemini API',
        icon: 'simple-icons:googlegemini',
      },
      {
        label: 'PDF Parse',
        icon: 'carbon:document-pdf',
      },
      {
        label: 'Tesseract OCR',
        icon: 'material-symbols:ocr',
      },
    ],
    description:
      'Summarization Hub is an AI-powered document summarization system developed to explore AI API integration, document processing, and backend architecture using Node.js.',
    repoLink: 'https://github.com/Eramfatima2004/SUMMARIZATION-HUB.git',
    sourceLink: '',
    category: [PROJECT_CATEGORY.FULL_STACK, PROJECT_CATEGORY.OPEN_SOURCE],
  },
  {
    imgSrc: '/ecosense.png',
    title: 'EcoSense Monitor',
    techIcons: [
      {
        label: 'ESP32',
        icon: 'simple-icons:espressif',
      },
      {
        label: 'MQ2 Gas Sensor',
        icon: 'carbon:sensor',
      },
      {
        label: 'I2S Microphone',
        icon: 'bx:microphone',
      },
      {
        label: 'Arduino IDE',
        icon: 'simple-icons:arduino',
      },
      {
        label: 'Web Serial API',
        icon: 'mdi:serial-port',
      },
    ],
    description:
      'Real-time environmental monitoring using ESP32 — tracks air quality (MQ2 gas sensor) and sound levels (I2S microphone) with a live web dashboard.',
    repoLink: 'https://github.com/Eramfatima2004/EcoSense-Monitor.git',
    sourceLink: '',
    category: [PROJECT_CATEGORY.FULL_STACK, PROJECT_CATEGORY.OPEN_SOURCE],
  },
  {
    imgSrc: '/writernest.png',
    title: 'WriterNest ✍️',
    techIcons: [
      getSkillByLabel(FRONTEND_SKILLS, 'React.js'),
      getSkillByLabel(FRONTEND_SKILLS, 'Tailwind CSS'),
      getSkillByLabel(BACKEND_SKILLS, 'Node.js'),
      getSkillByLabel(BACKEND_SKILLS, 'Express (Node.js Framework)'),
      getSkillByLabel(BACKEND_SKILLS, 'Mongodb'),
      {
        label: 'JWT',
        icon: 'logos:jwt-icon',
      },
    ],
    description:
      'WriterNest is a simple, writer-centric story publishing platform built to help new writers publish, manage, and understand their stories without the pressure of algorithms or cluttered interfaces.',
    repoLink: 'https://github.com/Eramfatima2004/WriterNest.git',
    sourceLink: '',
    category: [PROJECT_CATEGORY.FULL_STACK, PROJECT_CATEGORY.OPEN_SOURCE],
    isOngoing: true,
  },
];
