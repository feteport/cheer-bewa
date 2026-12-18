# CHEER-BEWA GitHub Actions Workflows

## Purpose
This directory contains GitHub Actions workflow configurations for automating project quality checks and development tasks.

## Planned Workflows
- Code quality checks.
- Automated unit and integration tests.
- Frontend build validation.
- Backend build validation.
- Dependency and security checks.
- Documentation validation.

## Development Rules
1. Use GitHub Actions for repeatable automation.
2. Run checks on pull requests and relevant branch updates.
3. Use supported and maintained action versions.
4. Apply least-privilege permissions.
5. Never expose secrets in workflow logs.
6. Store required credentials in GitHub repository secrets.
7. Review workflow changes before merging.

## Security Requirements
- Do not hardcode tokens, passwords, or private keys.
- Restrict workflow permissions to the minimum required.
- Review third-party actions before use.
- Avoid deploying unreviewed code automatically.

## Status
CI/CD strategy: Planned.
Implementation status: Not started.
