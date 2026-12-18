CHEER-BEWA

Root Repository Structure v1.0

Document Status: Approved Design
Architecture: Modular Monolith
Repository Strategy: Monorepo
Development Strategy: Free-First
Platform: Mobile-first Responsive Web Application
Date: December 18, 2026

---

1. Repository Overview

CHEER-BEWA uses a Monorepo structure to organize the frontend, backend, shared packages, infrastructure, documentation and development scripts in one Git repository.

The repository is designed to support independent development of the web application and API while maintaining shared types, consistent standards and centralized documentation.

2. Approved Root Directory Structure

cheer-bewa/
│
├── apps/
│   ├── web/              # Next.js frontend application
│   └── api/              # NestJS backend application
│
├── packages/
│   └── shared/           # Shared types and utilities
│
├── infrastructure/
│   ├── database/         # Database configuration and resources
│   ├── deployment/       # Deployment configuration
│   └── security/         # Security documentation and resources
│
├── docs/
│   ├── architecture/     # Architecture documents
│   ├── planning/         # Product and project planning
│   ├── security/         # Security policies and procedures
│   └── testing/          # QA plans and test documentation
│
├── scripts/              # Development and maintenance scripts
│
├── .github/
│   └── workflows/        # GitHub Actions workflows
│
├── .gitignore
├── README.md
├── DEVELOPMENT-ENVIRONMENT.md
├── PROJECT-STRUCTURE-DESIGN.md
└── ROOT-REPOSITORY-STRUCTURE.md

3. Directory Responsibilities

apps/

Contains the main application projects.

- "web/": Next.js, React and TypeScript frontend.
- "api/": NestJS and TypeScript backend API.

packages/

Contains reusable code shared between applications.

- "shared/": Shared TypeScript types, interfaces and safe utility functions.

infrastructure/

Contains infrastructure-related configuration and resources.

- "database/": Database setup, migration resources and configuration templates.
- "deployment/": Deployment documentation and configuration.
- "security/": Infrastructure security documentation.

docs/

Contains official project documentation.

- "architecture/": System design and architecture decisions.
- "planning/": Roadmaps, requirements and project plans.
- "security/": Security standards and policies.
- "testing/": Test plans, test cases and QA reports.

scripts/

Contains reviewed scripts for development, validation and maintenance.

.github/

Contains GitHub repository automation and CI/CD workflow definitions.

4. Repository Standards

- Keep frontend and backend code inside "apps/".
- Keep reusable shared code inside "packages/".
- Keep technical documentation inside "docs/".
- Never commit passwords, API keys, private keys, tokens or recovery codes.
- Use environment variable templates without real secrets.
- Keep ".gitignore" updated.
- Review all changes before committing and pushing.
- Use clear and descriptive commit messages.
- Do not introduce unnecessary dependencies.
- Document major architecture changes.

5. Security and Data Protection

- No production secrets in the repository.
- No real user data in the prototype.
- Environment files containing secrets must be excluded from Git.
- Database backups must be protected and encrypted.
- GitHub access must use secure authentication.
- Security-sensitive changes require review.

6. Implementation Boundaries

This document defines the approved repository design.

It does not mean that all directories, applications, dependencies or workflows have already been created.

Actual implementation will proceed in controlled stages after reviewing the required tools, compatibility, hosting limitations and security requirements.

7. Governance

- Major structural changes require Founder approval.
- All approved changes must be documented.
- Git is the source-control system.
- The "main" branch must contain reviewed and stable changes.
- Untested features must not be marked complete.
- Security and documentation reviews are part of project maintenance.

---

Document Version: 1.0
Status: Approved Design
Next Phase: Repository Foundation Setup