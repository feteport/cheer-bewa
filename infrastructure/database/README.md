# CHEER-BEWA Database Infrastructure

## Purpose
This directory contains database-related infrastructure configuration and documentation.

## Approved Technology Stack
- PostgreSQL
- Prisma ORM
- Prisma Migrate

## Planned Contents
- Database configuration templates.
- Prisma schema and migration-related resources.
- Database initialization scripts.
- Backup and restoration procedures.
- Database documentation.

## Security Requirements
1. Never commit database passwords or connection secrets.
2. Use environment variables for sensitive configuration.
3. Apply least-privilege database access.
4. Protect backups with encryption.
5. Test database restoration regularly.
6. Use fake/test data during prototype development.
7. Do not store unnecessary personal or identity information.

## Development Rules
- Keep database changes version-controlled through migrations.
- Review schema changes before applying them.
- Document important database changes.
- Verify backup and restoration procedures.

## Status
Database design: Approved v1.0.
Implementation status: Not started.
