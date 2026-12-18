CHEER-BEWA

Project Structure Design v1.0

Document Status: Approved Design
Architecture: Modular Monolith
Platform: Mobile-first Responsive Web Application
Development Strategy: Free-First
Date: December 18, 2026

---

1. Frontend Structure

Technology Stack

- React
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

Language Configuration

- Default language: English ("en")
- Secondary language: Amharic ("am")
- Language switcher supported.
- Architecture should allow additional languages in the future.

Main Features

- Home
- Marketplace
- Categories
- Search
- Listing Details
- Login and Registration
- User Dashboard
- Seller Dashboard
- Messaging
- Notifications
- User Profile
- Verification
- Help and Support
- Admin Dashboard

Frontend Organization

- "app/" — Routes and pages
- "components/" — Reusable UI components
- "features/" — Feature-specific components and logic
- "hooks/" — Reusable hooks
- "lib/" — Shared utilities
- "services/" — API communication
- "types/" — TypeScript types
- "i18n/" — Language management
- "styles/" — Global styles

2. Backend Structure

Technology Stack

- NestJS
- TypeScript
- REST API
- OpenAPI

Architecture: Modular Monolith

Main Modules

- Authentication
- Users
- Roles and Permissions
- Listings
- Categories
- Search
- Messaging
- Verification
- Notifications
- Moderation
- Reports
- Disputes
- Reviews
- Admin
- Audit Logs

Backend Organization

- "modules/" — Business modules
- "common/" — Shared guards, decorators, filters, pipes and validators
- "database/" — Database integration
- "config/" — Configuration
- "shared/" — Shared backend utilities

3. Database Structure

Technology

- PostgreSQL
- Prisma ORM
- Prisma Migrate

Main Tables

- users
- roles
- permissions
- user_roles
- listings
- categories
- listing_media
- listing_reviews
- conversations
- conversation_members
- messages
- verifications
- notifications
- reports
- disputes
- audit_logs

Data Protection

- Passwords stored only as secure hashes.
- No social media passwords, OTPs or recovery codes collected.
- Data minimization and retention rules required.
- Encrypted backups and restore testing required.
- Prototype uses fake/test data only until legal, privacy and hosting requirements are reviewed.

4. Security Modules

Security Components

- Authentication
- Authorization and RBAC
- Password Security
- MFA
- Session Security
- API Protection
- Input Validation
- Rate Limiting
- File Upload Security
- Data Protection
- Audit Logging
- Fraud Monitoring
- Backup and Recovery

Security Requirements

- Argon2id or a reviewed secure password-hashing equivalent.
- MFA mandatory for Admin and Moderator accounts.
- Server-side authorization checks.
- Least-privilege access.
- Secure session management.
- Protection against common web vulnerabilities.
- Human review for high-risk account restrictions.
- Audit records for sensitive administrative actions.

5. Testing Structure

Testing Types

- Unit Testing
- Integration Testing
- API Testing
- End-to-End Testing
- Security Testing
- Performance Testing
- Accessibility Testing
- Browser and Android Compatibility Testing
- Regression Testing

Planned Tools

- Jest
- Supertest
- Vitest
- React Testing Library
- Playwright
- OWASP ZAP
- Lighthouse

QA Requirements

- Test plans and test cases documented.
- Bugs classified by severity.
- Critical and High bugs resolved before production.
- Authentication and permissions tested.
- Security and privacy testing completed.
- Backup restoration tested.
- English and Amharic interfaces verified.
- Android mobile compatibility verified.

6. MVP Boundaries

Included Categories

1. Websites and Domains
2. Digital Businesses
3. Social Media Marketing Services
4. Content Creation Services

Deferred

- In-platform payments
- Escrow
- Social media account sales or transfers pending legal and platform-policy review.

7. Release and Compliance Conditions

- Legal and privacy review required before production.
- Ethiopian data protection and data residency requirements must be reviewed.
- No real user data on unreviewed hosting infrastructure.
- Security, backup, access-control and QA reviews required.
- Production release requires documented approval.

8. Governance

- Major architecture changes require Founder approval.
- All approved changes must be documented.
- Git version control is required.
- Untested features must not be marked complete.
- Security and project access information must be backed up securely.

---

Document Version: 1.0
Status: Approved Design
Next Phase: Implementation Planning and Foundation Setup