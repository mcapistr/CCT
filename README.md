# CCT

Client Care application for home builders.

## Monorepo structure

- `apps/api` - FastAPI backend
- `apps/web` - React frontend (role-based routes)
- `packages/contracts` - shared API contracts/types
- `docs/architecture` - architecture and build specs

## Quick start

### API

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn src.main:app --reload
```

### Web

```bash
cd apps/web
npm install
npm run dev
```
