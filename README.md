# InternCheck (Phase 1: Next.js + TypeScript)

Independent student-developed project. Not affiliated with AICTE.

## Run on macOS (VS Code)
1. Install Node 20+ (once):  `brew install node`   (no Homebrew? download from nodejs.org)
2. Unzip, then:  `cd ~/Downloads/interncheck && code .`
3. In the VS Code terminal (Ctrl+`):
   ```
   npm install
   npm run dev
   ```
4. Open http://localhost:3000
5. Optional checks: `npm run typecheck` and `npm run build`

## What Phase 1 contains
- App Router routes: `/`, `/learn`, `/report`, `/dashboard`, `/faq`
- `src/lib/fraud/engine.ts`: the rule-based engine, typed and reusable by the API in Phase 3
- History and reports still use browser localStorage (replaced by MongoDB in Phase 3)

## Not built yet
Tailwind/shadcn (Phase 2), MongoDB, auth and roles, FastAPI/scikit-learn, uploads, PDF reports, organization profiles.
