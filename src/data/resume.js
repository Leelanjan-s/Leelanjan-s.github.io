export const PROFILE = {
  logo: 'LS.',
  name: 'Leelanjan S',
  badge: 'Software engineer · Python · AI',
  headlineLead: 'Engineering ideas into',
  headlineAccent: 'real solutions.',
  heroIntro: 'I’m Leelanjan S. I build LLM features and backends in Python, with a focus on reliability.',
  role: 'AI Engineer · Software Engineer · Python Backend Engineer',
  summary:
    'Software Engineer with about a year at Pace Wisdom (paid intern first, now full-time). I build Python backends with Django and FastAPI and ship AI features on top of them: RAG pipelines over scanned documents, structured extraction with the Claude API and Pydantic, and agents with tool calling. My recent work is about keeping AI reliable: confidence-based routing to human review, role-based permissions, audit logs and approval flows for risky actions. 4 Anthropic certifications.',
  aboutShort:
    'Software Engineer at Pace Wisdom, working on backend and LLM features. B.E. in Electronics and Communication.',
  location: 'Karnataka, India',
  phone: '+91-7483482213',
  email: 'leelanjans828@gmail.com',
  github: 'https://github.com/Leelanjan-s',
  linkedin: 'https://linkedin.com/in/leelanjan-s-1989b6250',
  resumePdfUrl: '/Leelanjan_S_Resume.pdf',
};

export const HOME_SKILLS = [
  'Python',
  'FastAPI',
  'Django',
  'PostgreSQL',
  'Redis',
  'Docker',
  'LangGraph',
  'RAG',
  'pgvector',
];

export const SKILLS = [
  {
    category: 'LLM and agents',
    items: [
      'Claude API',
      'prompt engineering',
      'Pydantic',
      'tool calling',
      'AI agents',
      'MCP',
      'LangGraph',
    ],
  },
  {
    category: 'RAG and evaluation',
    items: ['RAG', 'embeddings', 'pgvector', 'OCR', 'confidence scoring'],
  },
  {
    category: 'Backend',
    items: [
      'Python',
      'FastAPI',
      'Django',
      'REST APIs',
      'PostgreSQL',
      'SQL',
      'Redis',
      'Docker',
      'Swagger',
    ],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub Actions', 'pytest', 'Claude Code', 'GitHub Copilot'],
  },
];

export const EXPERIENCE = [
  {
    period: 'Mar 2026 to present',
    title: 'Software Engineer, Pace Wisdom',
    summary: 'Backend and LLM work in Python.',
    achievements: [
      'AI Workforce (in progress, Python, PostgreSQL): Designing a middleware layer that controls which tools an LLM agent can use with role-based permissions, tamper-evident audit logs, a credential broker issuing short-lived single-use tokens, and a 5-level approval flow (L0 to L4); planning Langfuse tracing and cost tracking.',
      'TutorLoom (Core Backend Developer, Django, PostgreSQL, Redis, Celery, Docker): Built multi-tenant RBAC across 4 roles, JWT login with token rotation and blacklisting, REST APIs for learner progress and dashboards, Celery/Redis background jobs, Swagger/OpenAPI docs, and pytest/GitHub Actions CI/CD; coordinated team tasks in Plane and served as Maker on the Product Hunt launch team.',
      'Timesheet Application (Django, PostgreSQL): Built the Appraisal and Project modules and cron jobs; fixed bugs and design issues during Agile sprints.',
    ],
  },
  {
    period: 'Oct 2025 to Feb 2026',
    title: 'Full-Stack Intern, Pace Wisdom',
    summary: 'Paid internship, then a full-time role.',
    achievements: [
      'Started on TutorLoom with mentor, building core backend APIs, authentication, and multi-tenant data scoping.',
    ],
  },
  {
    period: 'Apr to Oct 2025',
    title: 'Data Science Intern, Skyllx',
    summary: 'Python and SQL data analysis.',
    achievements: ['Analyzed datasets and built SQL reporting workflows in Python.'],
  },
  {
    period: 'Sep 2024 to Feb 2025',
    title: 'Cloud Application Developer, Rooman Technologies',
    summary: 'Built and deployed cloud applications.',
    achievements: ['Developed and deployed cloud-hosted application services.'],
  },
  {
    period: 'Oct to Nov 2023',
    title: 'AI/ML Intern, AiRobosoft',
    summary: 'Computer vision detection and classification.',
    achievements: ['Built and evaluated computer vision detection and classification models.'],
  },
];

export const RESUME_PROJECTS = [
  {
    title: 'AI Document Intelligence: RAG Pipeline',
    stack: 'LangGraph, FastAPI, Pydantic, Tesseract, PostgreSQL, pgvector, Redis',
    bullets: [
      'Built a pipeline that classifies scanned documents and extracts structured fields using a RAG workflow in LangGraph, with output validated by Pydantic and served through FastAPI.',
      'Read text from scans with OCR (Tesseract) and improved accuracy on low-quality scans with image preprocessing.',
      'Added confidence-based routing: low-confidence results go to a human review screen instead of being saved wrong.',
    ],
  },
  {
    title: 'TutorLoom: Open-Source LMS',
    stack: 'Django, DRF, PostgreSQL, Redis, Celery, Docker',
    bullets: [
      'Core backend developer on a multi-tenant LMS for training institutes, colleges, and L&D teams.',
    ],
  },
  {
    title: 'AI Workforce: Middleware for Safe LLM Tool Use (in progress)',
    stack: 'Python, PostgreSQL',
    bullets: [
      'Middleware controlling LLM agent tool access via role-based permissions, credential brokering, and L0–L4 human approval flows.',
    ],
  },
  {
    title: 'Timesheet Application',
    stack: 'Django, PostgreSQL',
    bullets: ['Built Appraisal and Project modules and cron jobs during Agile sprints.'],
  },
  {
    title: 'Face Recognition Attendance System',
    stack: 'Apr 2025 · Python, OpenCV, CNN',
    bullets: ['Real-time face recognition with a CNN and a live camera feed to mark student attendance.'],
  },
];

export const CERTIFICATIONS = [
  { title: 'Claude Code in Action', issuer: 'Anthropic, May 2026' },
  { title: 'Building with the Claude API', issuer: 'Anthropic, Apr 2026' },
  { title: 'Introduction to MCP', issuer: 'Anthropic, Apr 2026' },
  { title: 'Agent Skills for Task Automation', issuer: 'Anthropic, Apr 2026' },
];

export const NON_ANTHROPIC_CERTIFICATIONS = [
  { title: 'AI and ML', issuer: 'AiRobosoft, 2023' },
  { title: 'Cloud Application Developer', issuer: 'Rooman, 2025' },
  { title: 'Transition to Data Science', issuer: 'Scaler, 2025' },
];

export const EDUCATION = {
  degree: 'B.E., Electronics & Communication Engineering',
  school: 'Govt. Engineering College, Karwar, 2025 · CGPA 7.42',
};

export const VOLUNTEERING = {
  organization: 'Akanksha Charitable Trust (NGO)',
  description: 'Taught students every weekend and visited schools and colleges during engineering.',
};
