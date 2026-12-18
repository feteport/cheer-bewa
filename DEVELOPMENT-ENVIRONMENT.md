# CHEER-BEWA — Development Environment

## 1. Project Overview
Project: CHEER-BEWA
Repository: https://github.com/feteport/cheer-bewa
Primary Branch: main
Development Approach: Android-first, Free-first

## 2. Development Device
- Device: Samsung Galaxy A16 4G
- Operating System: Android
- Code Editor: Acode
- Terminal: Termux

## 3. Installed Development Tools
- Git: 2.56.1
- Node.js: 24.24.0
- npm: 12.2.3
- TypeScript: 5.9.3

## 4. Approved Technology Stack

### Frontend
- React
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- NestJS
- TypeScript
- REST API
- OpenAPI

### Database
- PostgreSQL
- Prisma ORM

### Additional Tools
- TanStack Query
- React Hook Form
- Zod
- Zustand
- Redis and BullMQ (future phase)

## 5. Repository Structure
Main repository:
~/cheer-bewa

Shared editing folder:
~/storage/shared/CHEER-BEWA-EDIT

Important:
The shared editing folder is not the Git repository.
Files must be synchronized manually through Termux.

## 6. Next.js Android Compatibility Test
- Tested Next.js version: 16.5.2
- Android ARM64 SWC native package tested.
- Production build completed successfully.
- Development server started successfully.
- Test project is separate from the main repository.

## 7. Git Workflow
1. Edit files in Acode.
2. Save files.
3. Copy updated files into ~/cheer-bewa.
4. Review changes using git status and git diff.
5. Commit approved changes.
6. Push to GitHub.

## 8. Security Rules
- Never store passwords or OTPs in project files.
- Never share SSH private keys.
- Keep GitHub access secure.
- Use fake/test data during development.
- Review backups and security before ending work sessions.

## 9. Current Status
- Termux installed and working.
- GitHub SSH authentication verified.
- Main repository cloned.
- Acode shared-folder access verified.
- File synchronization test passed.
- Main application development has not started.