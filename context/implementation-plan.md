# Portfolio V1 Implementation Plan

## V1 Objective

Build a complete, polished, responsive, secure, accessible, and deployable professional portfolio website.

V1 should prioritize:

- Quality
- Professional presentation
- Clear storytelling
- Strong engineering evidence
- Production readiness

Do not over-engineer or delay deployment with experimental features.

A more creative and visually experimental redesign can be explored in V2.

---

# Content Architecture

## Personal Projects

Only two independent projects belong in the Projects section:

1. Dynamic Price Prediction in E-commerce
2. AI-Powered Developer Observability & Incident Assistant

Dynamic Price Prediction in E-commerce is the flagship project for V1.

## Professional Experience

All HashedIn by Deloitte work belongs exclusively in the Experience section.

The four workstreams are:

1. AI-Driven Clinical Trial Protocol Drafting Platform
2. AgentFactory
3. SmartWatch Community Platform
4. Medallion Architecture ETL Pipelines

For V1, these do not need separate public routes.

They should be presented as distinct sections within the Experience page.

---

# Website Routes

Implement:

/
├── Home
├── /projects
├── /projects/[slug]
├── /experience
└── /about

No dedicated /resume route - a resume PDF download button links directly
to /resume.pdf instead.

The content architecture should allow future expansion.

---

# Milestone 1 — Project Foundation

## Tasks

Create:

- Next.js application
- TypeScript configuration
- Tailwind CSS configuration
- ESLint configuration
- Clean project structure
- Git repository if not already initialized
- Basic environment variable structure if needed

Recommended application structure:

app/
components/
content/
lib/
public/

## Requirements

- Avoid unnecessary dependencies.
- Keep the initial project clean.
- Do not implement the complete portfolio yet.

## Expected Output

A clean, running development environment.

## Verification

- Development server runs
- Lint passes
- TypeScript verification passes where configured
- Production build passes

Stop after this milestone unless explicitly instructed to continue.

---

# Milestone 2 — Design System

## Tasks

Implement the reusable visual foundation:

- Typography
- Colors
- Layout containers
- Spacing system
- Navigation
- Buttons
- Links
- Section headings
- Metadata styles
- Cards
- Footer
- Responsive breakpoints

## Design Direction

Use:

- Light-first theme
- Editorial typography
- Engineering-notebook details
- Subtle grids and structural rules
- Restrained accent color

Avoid:

- Generic template aesthetics
- Glassmorphism
- Excessive gradients
- Neon styling
- Skill percentage bars
- Excessive animation

## Expected Output

A coherent reusable design system.

## Verification

- Responsive layout checks
- Keyboard navigation
- Visible focus states
- Contrast review

Stop after this milestone unless explicitly instructed to continue.

---

# Milestone 3 — Homepage

## Tasks

Implement:

1. Navigation
2. Hero
3. Selected Personal Projects
4. HashedIn Professional Experience preview
5. Technical Focus
6. Education and Research preview
7. Contact CTA
8. Footer

## Personal Projects

Feature:

- Dynamic Price Prediction in E-commerce
- AI-Powered Developer Observability & Incident Assistant

Do not include HashedIn work as independent project cards.

## Expected Output

A complete recruiter-facing homepage.

## Verification

- Responsive layout
- Navigation works
- No overflow
- Keyboard accessible

Stop after this milestone unless explicitly instructed to continue.

---

# Milestone 4 — Personal Project System

## Tasks

Create:

- Projects index page
- Typed project data model
- Reusable project case-study components
- Dynamic project route structure

The system should support adding future personal projects without redesigning the application.

## Flagship Project

Implement Dynamic Price Prediction in E-commerce first.

The case study should communicate:

- Exploratory data analysis
- Feature engineering
- Model development
- Evaluation
- Flask application
- MySQL
- Jenkins CI/CD
- Verified 96% prediction accuracy

Do not invent additional metrics or implementation details.

## Secondary Project

Implement:

AI-Powered Developer Observability & Incident Assistant

## Expected Output

Two polished personal project case studies.

## Verification

- Dynamic routes work
- Content is accurate
- Links work
- Mobile layout works

Stop after this milestone unless explicitly instructed to continue.

---

# Milestone 5 — Professional Experience

## Tasks

Create the HashedIn by Deloitte Experience page.

Structure the page around:

### 01

AI-Driven Clinical Trial Protocol Drafting Platform

### 02

AgentFactory

### 03

SmartWatch Community Platform

### 04

Medallion Architecture ETL Pipelines

Each workstream should communicate:

- Area
- System or problem
- Contribution
- Technologies
- Verified outcome where available

Do not create separate public routes for these workstreams in V1 unless explicitly requested later.

## Expected Output

A strong professional experience narrative.

## Verification

- Clear separation from personal projects
- No confidential information
- Responsive layout
- Accessible navigation

Stop after this milestone unless explicitly instructed to continue.

---

# Milestone 6 — About

## Tasks

Create:

- Professional summary
- Engineering focus
- Education
- Research
- Relevant coursework
- Technical interests

Avoid simply listing every technology.

Organize technical skills into meaningful categories.

## Expected Output

A clear professional profile.

## Verification

- Readability
- Responsive layout
- Semantic heading structure

Stop after this milestone unless explicitly instructed to continue.

---

# Milestone 7 — Resume and Assets

## Tasks

Add:

- Resume PDF download button (Hero and Contact) - no dedicated Resume
  page; self-activates once public/resume.pdf is provided
- Favicon
- Open Graph image
- Approved project assets
- Approved screenshots where available

Do not create fake screenshots.

Use placeholders only when clearly marked as TODO.

## Expected Output

A recruiter-ready portfolio.

---

# Milestone 8 — Production Readiness

Perform a dedicated review covering:

## SEO

- Metadata
- Page titles
- Meta descriptions
- Open Graph metadata
- Social metadata where appropriate
- Canonical URLs
- Sitemap
- robots.txt

## Accessibility

- Semantic HTML
- Keyboard navigation
- Focus states
- Contrast
- Alt text
- Heading hierarchy
- Reduced motion support

## Performance

- Image optimization
- Bundle size review
- Minimal client-side JavaScript
- Avoid unnecessary dependencies
- Avoid layout shifts

## Security

Review:

- Environment variables
- Secrets
- External links
- Third-party scripts
- Security headers
- Content Security Policy where appropriate
- Referrer Policy
- Permissions Policy
- Clickjacking protection

## General

- Broken links
- Mobile responsiveness
- Production build

## Expected Output

A production-ready deployment candidate.

---

# Milestone 9 — Deployment

Deployment workflow:

GitHub
↓
Vercel
↓
Temporary production URL
↓
Testing
↓
Custom domain
↓
Final verification

Before final production deployment:

- Production build must pass
- Links must be validated
- Mobile layout must be checked
- Metadata must be checked
- Security review must be completed
- No secrets must be committed

## Expected Output

A live public portfolio accessible through HTTPS.

---

# Definition of Done

V1 is complete only when:

- The application builds successfully
- Lint passes
- TypeScript checks pass where configured
- All V1 routes work
- Mobile layout works
- Navigation works
- Links work
- Personal and professional work are clearly separated
- SEO metadata exists
- Accessibility requirements are reviewed
- Security review is completed
- No secrets are committed
- Production deployment works
- HTTPS works
- The website is ready to add to a resume

---

# V2 Direction

V2 can explore a more creative and experimental visual identity.

Potential future improvements:

- More distinctive visual design
- Interactive architecture diagrams
- Animated system flows
- Interactive ML pipeline visualization
- More creative project storytelling
- Additional personal projects
- Engineering notes or blog
- Dark mode if it meaningfully improves the design
- Enhanced motion and interaction

Do not let V2 ideas delay V1 deployment.