# ADR-0001: Monorepo and role-based single web app

## Status
Accepted

## Context
The project requires rapid MVP delivery with one team and a shared domain model across Staff, Homeowner, and Trade experiences.

## Decision
Use a monorepo with:
- FastAPI backend (`apps/api`)
- Single React app with role-based routing (`apps/web`)
- Shared contracts package (`packages/contracts`)

## Consequences
- Faster shared-component and contract iteration
- Simpler CI/CD bootstrap for MVP
- Must maintain strict module boundaries as complexity grows
