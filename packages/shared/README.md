# CHEER-BEWA Shared Package

## Purpose
This directory contains reusable code and shared definitions used by the CHEER-BEWA applications.

## Planned Contents
- Shared TypeScript types and interfaces.
- Common constants and enums.
- API request and response definitions.
- Shared validation schemas.
- Common business rules where appropriate.

## Development Rules
1. Keep shared code independent of frontend and backend frameworks where possible.
2. Avoid duplicating definitions across applications.
3. Do not place secrets or environment-specific credentials here.
4. Maintain clear naming and documentation.
5. Add tests for shared validation and business rules.
6. Keep package dependencies minimal.

## Architecture
- Monorepo shared package.
- TypeScript-based.
- Reusable by both web and API applications.

## Status
Shared package design: Approved as part of the root repository structure.
Implementation status: Not started.
