# Surjeeth R Portfolio Website

## Project Purpose

Build a distinctive, professional, production-quality portfolio website for Surjeeth R.

The primary audience is:

1. Recruiters
2. Hiring managers
3. Engineering managers
4. Software engineers reviewing technical work
5. Potential collaborators

The website should demonstrate both professional experience and engineering ability.

This must not look like a generic AI-generated developer portfolio.

---

# Source of Truth

Before making factual claims about Surjeeth, read the relevant files inside:

- context/portfolio-content.md
- context/project-details.md
- context/experience.md
- context/design-brief.md
- context/implementation-plan.md

The original source document is located at:

- references/Surjeeth_R_Portfolio_Content.docx

## Critical Rule

Do not fabricate:

- Metrics
- Achievements
- Employers
- Project functionality
- Technologies
- Certifications
- Responsibilities
- Dates
- Client information
- Awards
- Dataset sizes
- Performance statistics

If information is unclear or missing, use a clearly identified TODO or ask the user.

Never invent information simply to make portfolio copy sound more impressive.

All public content must be something Surjeeth can confidently explain during an interview.

---

# Portfolio Content Separation

There are two distinct categories of work.

## Personal Projects

Only the following independent projects belong in the Projects section:

1. Dynamic Price Prediction in E-commerce
2. AI-Powered Developer Observability & Incident Assistant

These are documented in:

- context/project-details.md

## Professional Experience

All work completed during the HashedIn by Deloitte internship belongs exclusively in the Experience section.

The four internship workstreams are:

1. AI-Driven Clinical Trial Protocol Drafting Platform
2. AgentFactory
3. SmartWatch Community Platform
4. Medallion Architecture ETL Pipelines

These are documented in:

- context/experience.md

Do not present HashedIn internship work as independent personal projects.

Do not duplicate project descriptions unnecessarily between the Projects and Experience sections.

---

# Primary Goal

The portfolio should answer these questions quickly:

1. Who is Surjeeth?
2. What type of engineer is he?
3. What independent projects has he built?
4. What real-world engineering experience does he have?
5. What technologies does he work with?
6. Why should someone interview him?
7. How can someone contact him?

Prioritize evidence of engineering work over generic claims.

---

# Professional Positioning

Surjeeth should primarily be positioned as a:

Backend-leaning Full-Stack Engineer

with experience across:

- Java and Spring Boot
- Python and backend systems
- AI-integrated applications
- Applied machine learning
- Agentic AI and RAG
- Data engineering
- Cloud-native and containerized systems

Do not force every skill into one headline.

The portfolio should communicate technical breadth while maintaining a clear engineering identity.

---

# V1 Scope

V1 must prioritize:

- A complete working website
- Strong professional presentation
- Responsive design
- Production readiness
- SEO
- Accessibility
- Security
- Deployment

Do not over-engineer V1.

The goal is to create a portfolio that can confidently be:

- Added to a resume
- Shared with recruiters
- Shared with hiring managers
- Used in job applications

A more creative and experimental visual redesign can be explored in V2 after V1 is deployed.

---

# Website Architecture

V1 should contain:

/
├── Home
├── Projects
│   ├── Dynamic Price Prediction in E-commerce
│   └── AI-Powered Developer Observability & Incident Assistant
├── Experience
│   └── HashedIn by Deloitte
│       ├── AI-Driven Clinical Trial Protocol Drafting Platform
│       ├── AgentFactory
│       ├── SmartWatch Community Platform
│       └── Medallion Architecture ETL Pipelines
└── About

There is no dedicated Resume route. A resume PDF download button (Hero
and Contact) links directly to /resume.pdf once that file is provided;
it self-activates once the file exists, no separate page.

For V1, the HashedIn workstreams do not need separate public routes.

They should be presented as distinct, well-designed sections within the Experience page.

The architecture should allow individual case-study pages to be added later if needed.

---

# Design Philosophy

V1 should feel:

- Modern
- Professional
- Intentional
- Technically sophisticated
- Minimal but not boring
- Distinctive without being gimmicky

Use an engineering-notebook/editorial design direction.

The visual identity should use:

- Strong typography
- Clear visual hierarchy
- Generous whitespace
- Subtle structural grids or rules
- Technical metadata used sparingly
- Restrained accent colors
- Purposeful interactions

Avoid:

- Generic portfolio templates
- Generic AI-generated aesthetics
- Excessive glassmorphism
- Random floating blobs
- Excessive gradients
- Neon or cyberpunk styling
- Skill rating bars
- Excessive animations
- Scroll hijacking
- Decorative elements that hurt readability
- Huge walls of text

The engineering work should be the primary visual focus.

---

# Theme

V1 should be light-first.

Preferred direction:

- Warm neutral or off-white background
- Near-black primary text
- Muted secondary text
- One restrained professional accent color

Light is the default theme. A dark theme is also implemented and
user-toggleable (via the nav), per explicit request - not added merely
because it is common in developer portfolios. It reuses the same design
tokens (background, foreground, muted, border, accent) with values
adjusted for contrast on a dark background, so components do not need
per-component dark-mode styling.

---

# Typography

Use:

- A clean, professional sans-serif for primary content
- Monospace sparingly for technical metadata

Examples of appropriate metadata:

PROJECT / 01
2026
PYTHON · FLASK · SCIKIT-LEARN

Do not use monospace for large blocks of body content.

---

# Technical Stack

Use:

- Next.js
- TypeScript
- React
- Tailwind CSS

Prefer:

- Server Components by default
- Client Components only when necessary
- Native platform capabilities before adding dependencies
- Reusable components
- Semantic HTML
- Strong TypeScript typing

Avoid unnecessary dependencies.

Before installing a dependency:

1. Check whether the feature can be implemented with existing tools.
2. Justify why the dependency is necessary.
3. Prefer stable and well-maintained packages.

---

# Architecture

Keep content separate from presentation.

Recommended structure:

app/
components/
content/
lib/
public/

Portfolio content should ideally be stored in structured content files rather than duplicated throughout multiple components.

Updating project content should not require editing multiple UI components.

---

# Personal Project Presentation

The Projects section should contain only the two independent projects.

## Flagship Project

Dynamic Price Prediction in E-commerce is the flagship project for V1.

It should receive the richest project case-study treatment.

The verified project workflow includes:

- Exploratory data analysis
- Feature engineering
- Machine learning model development
- Model evaluation
- Flask application development
- MySQL
- Jenkins CI/CD
- Agile/JIRA workflow

The verified reported metric is:

96% prediction accuracy.

Do not invent additional metrics such as:

- Dataset size
- RMSE
- MAE
- Latency
- Number of users
- Deployment statistics

unless the user explicitly provides them.

The case study should communicate that the project extended beyond training a model in a notebook and included production-oriented engineering practices.

A conceptual system flow or architecture diagram may only use verified project information.

## Secondary Personal Project

AI-Powered Developer Observability & Incident Assistant should also have a detailed project presentation.

It should communicate:

- Observability
- Event processing
- Anomaly detection
- Incident correlation
- Retrieval-Augmented Generation
- Semantic search
- Root-cause explanations
- Suggested remediation

Do not fabricate architecture or implementation details beyond the approved content.

---

# Professional Experience Presentation

The Experience page should present:

## HashedIn by Deloitte

Software Engineering Intern

The internship should be introduced with an overview and then divided into four distinct workstreams:

1. AI-Driven Clinical Trial Protocol Drafting Platform
2. AgentFactory
3. SmartWatch Community Platform
4. Medallion Architecture ETL Pipelines

These should be presented as professional engineering contributions, not as independent personal projects.

The Experience page should emphasize:

- Scope of work
- Systems built
- Technical contributions
- Engineering decisions
- Technologies
- Verified outcomes

Do not reveal:

- Confidential client information
- Internal source code
- Proprietary architecture
- Confidential datasets
- Unverified metrics

---

# Accessibility Requirements

The website must:

- Use semantic HTML
- Support keyboard navigation
- Have visible focus states
- Use accessible labels
- Maintain sufficient contrast
- Respect prefers-reduced-motion
- Use appropriate heading hierarchy
- Include meaningful alt text
- Avoid using color as the only way to communicate meaning

Do not sacrifice accessibility for visual effects.

---

# Responsive Requirements

The website must work well on:

- Mobile
- Tablet
- Laptop
- Large desktop screens

Mobile must not be treated as an afterthought.

Test layouts at narrow widths before considering a feature complete.

Avoid:

- Horizontal scrolling
- Tiny touch targets
- Desktop-only navigation
- Text overflow
- Unusable project cards on mobile

---

# Performance Requirements

Prioritize:

- Fast initial load
- Optimized images
- Minimal JavaScript
- Minimal unnecessary client-side state
- No unnecessary animation libraries
- No layout shift
- Lazy loading where appropriate

Do not add heavy dependencies for small visual effects.

---

# SEO Requirements

Implement:

- Page-specific metadata
- Meaningful titles
- Meta descriptions
- Open Graph metadata
- Social metadata where appropriate
- Canonical URLs
- robots configuration
- sitemap
- Proper semantic HTML

Use a configurable site URL so the production domain can be changed easily.

---

# Security Requirements

This is a public production website.

Follow these rules:

- Never expose secrets in client-side code.
- Never commit real secrets.
- Do not add authentication unless explicitly required.
- Do not add a database unless explicitly required.
- Avoid unnecessary API routes.
- Validate and sanitize external input.
- Configure appropriate security headers.
- Use HTTPS in production.
- Review all third-party scripts.
- Use target="_blank" only with appropriate rel attributes.
- Do not expose internal implementation details unnecessarily.

Keep the attack surface small.

---

# Development Workflow

For substantial tasks:

1. Inspect the existing project.
2. Read CLAUDE.md.
3. Read relevant context files.
4. Explain or create a concise implementation plan.
5. Implement in logical steps.
6. Run verification.
7. Fix errors.
8. Summarize what changed.

Do not make unrelated changes.

Do not rewrite large parts of the project unless necessary.

---

# Verification

Before declaring work complete:

1. Run lint.
2. Run TypeScript checks where configured.
3. Run the production build.
4. Fix all errors.
5. Check for obvious responsive issues.
6. Check keyboard accessibility.
7. Check for broken links.
8. Review changes before committing.

Do not claim something is verified unless the verification was actually run.

---

# Git

Use meaningful commits.

Examples:

feat: initialize portfolio application
feat: add portfolio design system
feat: implement homepage
feat: add dynamic price prediction case study
feat: add hashedin experience page
fix: improve mobile navigation
fix: resolve accessibility issues
chore: configure security headers

Avoid unrelated changes in the same commit.

---

# Important Working Style

Do not rush to generate the entire website at once.

Work incrementally.

Prefer:

Research → Plan → Implement → Verify → Review

When the task involves a major design or architecture decision, explain the reasoning before making irreversible changes.

When uncertain about portfolio content, do not invent details.

Ask the user or leave a clearly identified TODO.
