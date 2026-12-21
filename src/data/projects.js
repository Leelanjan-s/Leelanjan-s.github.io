export const PROJECT_FILTERS = ['All', 'AI', 'Backend', 'Web'];

export const PROJECTS = [
  {
    slug: 'tutorloom',
    title: 'TutorLoom',
    categories: ['Backend', 'Web'],
    cardDesc: 'Open-source multi-tenant LMS. I contribute to the backend.',
    cardTags: ['Django', 'PostgreSQL', 'Celery'],
    stackTags: ['Django', 'DRF', 'PostgreSQL', 'Redis', 'Celery', 'React', 'TypeScript'],
    thumbnail: '/screenshots/tutorloom/web-admin-dashboard.png',
    thumbnailAlt: 'TutorLoom institute admin dashboard',
    overview:
      'An open-source, self-hosted learning management system by Pace Wisdom Solutions for institutes and training teams.',
    problem:
      'Training institutes need tenant-isolated cohorts, sequential course unlocking, assignment evaluation, and exportable progress reporting in one API-first platform.',
    contribution:
      'Backend development, role-based access control across 4 roles, JWT login with token rotation and blacklisting, learner progress APIs, Celery/Redis background jobs, Swagger/OpenAPI docs, task coordination in Plane, and code review.',
    features: [
      'Organization-scoped multi-tenancy across courses, staff, batches, and student rosters',
      'Hierarchical course builder (courses, modules, lesson nodes, tasks, and timed quizzes)',
      'Bulk CSV and Excel student onboarding with sample template downloads',
      'Trainer evaluation queue with scoring, written feedback, and multi-sheet Excel progress exports',
      'OpenAPI 3 / Swagger UI documentation and JWT authentication powering web and Flutter apps',
    ],
    architecture: [
      'React / Flutter clients',
      'Django REST + JWT',
      'Roles and tenant scoping',
      'PostgreSQL',
      'Redis + Celery',
    ],
    videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/nrO0jZ6eAuM',
    screenshots: [
      {
        src: '/screenshots/tutorloom/web-admin-dashboard.png',
        caption: 'Institute admin dashboard with batch, staff, and student analytics',
      },
      {
        src: '/screenshots/tutorloom/web-course-builder.png',
        caption: 'Structured course builder with modules and lesson nodes',
      },
      {
        src: '/screenshots/tutorloom/web-student-roadmap.png',
        caption: 'Guided learner roadmap with step-by-step completion tracking',
      },
    ],
    links: [
      { label: 'Live site', url: 'https://tutorloom.io', primary: true },
      { label: 'GitHub repository', url: 'https://github.com/pacewisdomhq/TutorLoom', primary: false },
    ],
  },
  {
    slug: 'ai-document-intelligence',
    title: 'AI Document Intelligence',
    categories: ['AI', 'Backend'],
    cardDesc: 'Extracts fields from scans, with human review.',
    cardTags: ['FastAPI', 'LangGraph', 'pgvector'],
    stackTags: [
      'FastAPI',
      'LangGraph',
      'PostgreSQL',
      'pgvector',
      'all-MiniLM-L6-v2',
      'Tesseract OCR',
      'Pydantic',
      'Next.js',
    ],
    thumbnail: '/screenshots/ai-doc-intel/dashboard.png',
    thumbnailAlt: 'AI Document Intelligence dashboard with metrics and routing outcomes',
    overview:
      'An asynchronous document processing platform combining Tesseract OCR, token-bounded chunking with local all-MiniLM-L6-v2 embeddings, pgvector similarity search, and LangGraph structured extraction with human-in-the-loop review.',
    problem:
      'Multi-page scanned documents contain noisy boilerplate alongside critical fields; extracting structured JSON reliably requires schema validation, source citations, strict user isolation, and human review when confidence or retrieval falls short.',
    contribution:
      'Designed and built the FastAPI backend, 7-node LangGraph agent pipeline, pgvector RAG service, Pydantic validation rules, PostgreSQL/Redis/MinIO integration, and Next.js review dashboard.',
    features: [
      '7-node LangGraph workflow: OCR, classification, token-bounded chunking & embedding, pgvector retrieval, extraction, validation, and confidence routing',
      'Token-offset chunking capped at 256 tokens to match all-MiniLM-L6-v2 without silent truncation or formatting loss',
      'PostgreSQL pgvector storage (384-dim embeddings) strictly filtered by user_id and document_id with cascade deletion',
      'Per-field source chunk citations persisted in PostgreSQL and displayed side-by-side on the Audit Extract screen',
      'Automatic routing to review_needed when confidence < 0.80 or when retrieval fails or returns no chunks',
    ],
    architecture: [
      'Tesseract OCR',
      'Classification',
      'Chunk & embed',
      'pgvector retrieval',
      'LangGraph extraction',
      'Pydantic validation',
      'Human review (< 0.80)',
    ],
    screenshots: [
      {
        src: '/screenshots/ai-doc-intel/dashboard.png',
        caption: 'DocIntel AI dashboard with processing metrics, agent latency, and routing outcomes',
      },
      {
        src: '/screenshots/ai-doc-intel/review.png',
        caption: 'Human-in-the-loop Review Queue showing low-confidence documents flagged for audit',
      },
      {
        src: '/screenshots/ai-doc-intel/audit-extract.png',
        caption: 'Side-by-side Audit Extract view with field confidence scores and supporting pgvector chunks',
      },
    ],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/Leelanjan-s/AI-Document-Intelligence-Platform',
        primary: true,
      },
    ],
  },
  {
    slug: 'online-course-v2',
    title: 'online-course-v2',
    categories: ['Backend', 'Web'],
    cardDesc: 'Course platform with quizzes and checkout.',
    cardTags: ['FastAPI', 'SQLAlchemy', 'Stripe'],
    stackTags: ['FastAPI', 'SQLAlchemy', 'SQLite', 'Jinja2', 'Stripe', 'JWT', 'Passlib'],
    thumbnail: '/screenshots/online-course-v2/student-dashboard.png?v=2',
    thumbnailAlt: 'online-course-v2 student dashboard with enrolled courses',
    overview:
      'A server-rendered online learning application built with FastAPI and Jinja2 templates, backed by SQLAlchemy and SQLite, supporting separate admin, teacher, and student flows.',
    problem:
      'Small training programs need a straightforward web application to publish course materials and quizzes, verify users by email, and handle paid course enrollments.',
    contribution:
      'Built the FastAPI routes, SQLAlchemy data models, JWT authentication, Stripe payment integration, and Jinja2 templates.',
    features: [
      'JWT authentication with bcrypt password hashing and email verification via FastAPI-Mail',
      'Role-specific dashboards for administrators, teachers, and students',
      'Course content management, video player, and multiple-choice quiz tracking per enrollment',
      'Stripe Checkout session creation and payment verification callback for automated enrollment',
    ],
    architecture: [
      'Jinja2 templates',
      'FastAPI routes & auth',
      'SQLAlchemy ORM',
      'SQLite (course.db)',
      'Stripe + SMTP',
    ],
    screenshots: [
      {
        src: '/screenshots/online-course-v2/student-dashboard.png?v=2',
        caption: 'Student dashboard with owned courses, video player access, and Stripe enrollment',
      },
      {
        src: '/screenshots/online-course-v2/course-player.png',
        caption: 'Course player with active YouTube lesson and sidebar content tracking',
      },
      {
        src: '/screenshots/online-course-v2/teacher-dashboard.png?v=2',
        caption: 'Teacher portal for uploading videos/files/quizzes and tracking student progress',
      },
      {
        src: '/screenshots/online-course-v2/admin-dashboard.png?v=2',
        caption: 'Admin panel for managing users, instructors, and course pricing',
      },
      {
        src: '/screenshots/online-course-v2/login.png',
        caption: 'Sign-in and registration view for students, teachers, and admins',
      },
    ],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/Leelanjan-s/online-course-v2',
        primary: true,
      },
    ],
  },
  {
    slug: 'website',
    title: 'Studio website',
    categories: ['Web'],
    cardDesc: 'Single-page creative studio showcase.',
    cardTags: ['React', 'Vite', 'Tailwind'],
    stackTags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'React Hook Form', 'Zod'],
    thumbnail: '/screenshots/website/work.png',
    thumbnailAlt: 'Oblique Creative Studio selected work showcase',
    overview:
      'Oblique is a single-page creative product studio showcase built with React 18, Vite, and Tailwind CSS, featuring momentum scrolling, theme switching, filterable work grids, and Zod-validated inquiry forms.',
    problem:
      'A studio landing page needs responsive layout sections, smooth scroll-triggered reveals, and client-side form validation with graceful fallback when no form backend is configured.',
    contribution:
      'Implemented the React component structure, Tailwind styling, theme persistence, scroll animations, and Zod-validated inquiry form.',
    features: [
      'Light and dark theme toggle persisted in localStorage',
      'Smooth momentum scrolling with Lenis and viewport reveal transitions with Framer Motion',
      'Interactive work, services, industries, process, and technology sections',
      'Inquiry form built with React Hook Form and Zod schema validation supporting Formspree or local simulation',
    ],
    architecture: [
      'React 18 + Vite SPA',
      'Tailwind CSS tokens',
      'Framer Motion + Lenis',
      'React Hook Form + Zod',
    ],
    screenshots: [
      {
        src: '/screenshots/website/work.png',
        caption: 'Oblique Studio filterable selected work grid',
      },
      {
        src: '/screenshots/website/hero.png',
        caption: 'Oblique Studio hero section and navigation',
      },
    ],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/Leelanjan-s/website',
        primary: true,
      },
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
