# CHEER-BEWA Backend API

## Purpose
This directory contains the backend API application for the CHEER-BEWA digital marketplace.

## Approved Technology Stack
- NestJS
- TypeScript
- REST API
- OpenAPI Documentation

## Architecture
- Modular Monolith.
- Feature-based module organization.
- Shared common utilities.
- Centralized configuration.
- PostgreSQL database integration through Prisma ORM.

## Core Modules
- Authentication
- Users
- Roles and Permissions
- Listings and Categories
- Search
- Messaging
- Verification
- Notifications
- Moderation and Reports
- Disputes and Reviews
- Administration
- Audit Logs

## Security Requirements
1. Enforce authorization on the server.
2. Use secure password hashing.
3. Apply input validation and rate limiting.
4. Protect API endpoints and user sessions.
5. Record important administrative actions.
6. Never store plaintext passwords.
7. Never collect social media passwords, OTPs, or recovery codes.

## API Standards
- Version API endpoints.
- Document endpoints using OpenAPI.
- Use consistent response and error formats.
- Validate all incoming requests.
- Apply authentication and permissions where required.

## Status
Backend design: Approved v1.0.
Implementation status: Not started.
