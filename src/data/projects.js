export const PROJECTS = [
  {
    slug: 'tutorloom',
    title: 'TutorLoom',
    shortDesc:
      'An open-source multi-tenant LMS by Pace Wisdom Solutions. I contribute to the backend: role-based access, JWT login, learner progress APIs and background jobs.',
    stack: 'Django, DRF, PostgreSQL, Redis, Celery, React, TypeScript',
    featured: true,
    thumbnail: '/screenshots/tutorloom/web-admin-dashboard.png',
    thumbnailAlt: 'TutorLoom institute admin dashboard',
    overview:
      'TutorLoom is an open-source, self-hosted Learning Management System built by Pace Wisdom Solutions for institutes and training teams. One deployment serves multiple isolated organizations with structured courses, learner batches, grading queues, progress analytics, and mobile support.',
    problem:
      'Training institutes need tenant-isolated cohorts, sequential course unlocking, assignment evaluation, and exportable progress reporting in one API-first platform.',
    features: [
      'Organization-scoped multi-tenancy across courses, staff, batches, and student rosters',
      'Hierarchical course builder (courses, modules, lesson nodes, tasks, and timed quizzes)',
      'Bulk CSV and Excel student onboarding with sample template downloads',
      'Trainer evaluation queue with scoring, written feedback, and multi-sheet Excel progress exports',
      'OpenAPI 3 / Swagger UI documentation and JWT authentication powering web and Flutter apps',
    ],
    architecture: [
      'React 19 / Flutter Clients',
      'Django REST Framework + JWT',
      'RBAC & Tenant Scoping',
      'PostgreSQL',
      'Redis + Celery Workers',
    ],
    contribution:
      'Backend development, role-based access control (superadmin, org_admin, teacher, student), JWT authentication, learner progress APIs, background jobs, task coordination, and code review.',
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
      { label: 'Live site', url: 'https://tutorloom.io' },
      { label: 'GitHub repository', url: 'https://github.com/pacewisdomhq/TutorLoom' },
    ],
  },
  {
    slug: 'ai-document-intelligence',
    title: 'AI Document Intelligence',
    shortDesc:
      'Classifies scanned documents, retrieves relevant chunks from PostgreSQL pgvector, extracts structured fields via LangGraph, and routes low-confidence results to human review.',
    stack: 'FastAPI, LangGraph, PostgreSQL, pgvector, all-MiniLM-L6-v2, Tesseract, Pydantic, Next.js',
    featured: true,
    thumbnail: '/screenshots/ai-doc-intel/dashboard.png',
    thumbnailAlt: 'AI Document Intelligence dashboard and review queue',
    overview:
      'An asynchronous document processing platform combining Tesseract OCR, dynamic schema discovery, token-bounded chunking with local sentence-transformers embeddings (all-MiniLM-L6-v2), pgvector similarity search, and LangGraph structured extraction with human-in-the-loop review.',
    problem:
      'Multi-page scanned documents contain noisy boilerplate alongside critical fields; extracting structured JSON reliably requires schema validation, source citations, strict user isolation, and human review when confidence or retrieval falls short.',
    features: [
      '7-node LangGraph workflow: OCR, classification, token-bounded chunking & embedding, pgvector retrieval, extraction, validation, and confidence routing',
      'Token-offset chunking capped at 256 tokens to match all-MiniLM-L6-v2 without silent truncation or formatting loss',
      'PostgreSQL pgvector storage (384-dim embeddings) strictly filtered by user_id and document_id with cascade deletion',
      'Per-field source chunk citations persisted in PostgreSQL and displayed side-by-side on the reviewer screen',
      'Automatic routing to review_needed when confidence < 0.80 or when retrieval fails or returns no chunks',
    ],
    architecture: [
      'Tesseract OCR',
      'Classification',
      'Token Chunk & Embed',
      'pgvector Retrieval',
      'LangGraph Extraction',
      'Pydantic Validation',
      'Human Review (< 0.80)',
    ],
    contribution:
      'Designed and built the FastAPI backend, LangGraph agent pipeline, pgvector RAG service, Pydantic validation rules, PostgreSQL/Redis/MinIO integration, and Next.js review dashboard.',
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
    walkthroughPlan: [
      '0:00–0:15 — Sign in and upload a multi-page sample invoice PDF',
      '0:15–0:35 — Show background LangGraph pipeline status (OCR, pgvector indexing, retrieval, extraction)',
      '0:35–0:55 — Open the Review Queue side-by-side view and inspect field confidence scores and supporting chunk citations',
      '0:55–1:10 — Edit a field, approve the review, and show the updated completed status',
    ],
    links: [
      { label: 'GitHub repository', url: 'https://github.com/Leelanjan-s/AI-Document-Intelligence-Platform' },
    ],
  },
  {
    slug: 'online-course-v2',
    title: 'online-course-v2',
    shortDesc:
      'A FastAPI and Jinja2 course platform with role-based dashboards, quiz management, email notifications, and Stripe checkout.',
    stack: 'FastAPI, SQLAlchemy, SQLite, Jinja2, Stripe, JWT, Passlib',
    featured: false,
    thumbnail: '/screenshots/online-course-v2/student-dashboard.png',
    thumbnailAlt: 'online-course-v2 student dashboard with enrolled courses and Stripe enrollment',
    overview:
      'A server-rendered online learning application built with FastAPI and Jinja2 templates, backed by SQLAlchemy and SQLite. It supports separate admin, teacher, and student flows from course creation through paid enrollment.',
    problem:
      'Small training programs need a straightforward web application to publish course materials and quizzes, verify users by email, and handle paid course enrollments.',
    features: [
      'JWT authentication with bcrypt password hashing and email verification via FastAPI-Mail',
      'Role-specific dashboards for administrators, teachers, and students',
      'Course content management and multiple-choice quiz tracking per enrollment',
      'Stripe Checkout session creation and payment verification callback for automated enrollment',
    ],
    architecture: [
      'Jinja2 Templates',
      'FastAPI Routers & Auth',
      'SQLAlchemy ORM',
      'SQLite (course.db)',
      'Stripe Checkout + SMTP',
    ],
    contribution:
      'Built the FastAPI routes, SQLAlchemy data models, JWT authentication, Stripe payment integration, and Jinja2 templates.',
    screenshots: [
      {
        src: '/screenshots/online-course-v2/student-dashboard.png',
        caption: 'Student dashboard with owned courses, video player access, and Stripe enrollment',
      },
      {
        src: '/screenshots/online-course-v2/course-player.png',
        caption: 'Course player with lesson sidebar and video/content tracking',
      },
      {
        src: '/screenshots/online-course-v2/teacher-dashboard.png',
        caption: 'Teacher portal for uploading videos/files/quizzes and tracking student progress',
      },
      {
        src: '/screenshots/online-course-v2/admin-dashboard.png',
        caption: 'Admin panel for managing users, instructors, and course pricing',
      },
      {
        src: '/screenshots/online-course-v2/login.png',
        caption: 'Sign-in and registration view for students, teachers, and admins',
      },
    ],
    walkthroughPlan: [
      '0:00–0:15 — Register or sign in on the FastAPI login page',
      '0:15–0:30 — Switch to the teacher dashboard to create a course, upload content, and add a quiz',
      '0:30–0:50 — Open the student dashboard and trigger the Stripe Checkout enrollment flow',
      '0:50–1:05 — Show the enrolled course, lesson completion, and quiz submission',
    ],
    links: [
      { label: 'GitHub repository', url: 'https://github.com/Leelanjan-s/online-course-v2' },
    ],
  },
  {
    slug: 'website',
    title: 'website',
    shortDesc:
      'OBLIQUE Creative Studio Website: a single-page React and Vite showcase with smooth scrolling, theme switching, and Zod-validated inquiry forms.',
    stack: 'React 18, Vite, Tailwind CSS, Framer Motion, Lenis, React Hook Form, Zod',
    featured: false,
    thumbnail: '/screenshots/website/work.png',
    thumbnailAlt: 'Oblique Creative Studio selected work grid',
    overview:
      'Oblique is a single-page creative product studio showcase built with React 18, Vite, and Tailwind CSS, featuring momentum scrolling, light/dark theme persistence, filterable work grids, and validated inquiry forms.',
    problem:
      'A studio landing page needs responsive layout sections, smooth scroll-triggered reveals, and client-side form validation with graceful fallback when no form backend is configured.',
    features: [
      'Light and dark theme toggle persisted in localStorage',
      'Smooth momentum scrolling with Lenis and viewport reveal transitions with Framer Motion',
      'Interactive work, services, industries, process, and technology sections',
      'Inquiry form built with React Hook Form and Zod schema validation supporting Formspree or local simulation',
    ],
    architecture: [
      'React 18 + Vite SPA',
      'Tailwind CSS Theme Tokens',
      'Framer Motion + Lenis',
      'React Hook Form + Zod',
    ],
    contribution:
      'Implemented the React component structure, Tailwind styling, theme persistence, scroll animations, and Zod-validated inquiry form.',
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
    walkthroughPlan: [
      '0:00–0:15 — Load the Oblique Studio hero and toggle between light and dark themes',
      '0:15–0:35 — Scroll through Work, Services, Industries, and Process sections',
      '0:35–0:55 — Select an industry segment and submit the Zod-validated inquiry form',
    ],
    links: [
      { label: 'GitHub repository', url: 'https://github.com/Leelanjan-s/website' },
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
