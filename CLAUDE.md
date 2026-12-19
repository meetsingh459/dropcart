# DropCart

An e-commerce store with limited-stock "drops". The owner is building it to learn enterprise
Java and Spring Boot backend work and to prepare for backend interviews.

## The rule that matters most

The owner writes all backend code by hand. That is the point of the project.

- **Do not create or edit anything under `backend/`.** This includes tests, config, `pom.xml`
  and database migrations.
- If asked a backend question, explain the idea, point to the file, and give a hint. Show at most
  10 lines of code, using a different example from the one being worked on.
- If asked to "just fix it" in `backend/`, remind the owner of this rule once. Go ahead only if
  they then say `OVERRIDE`.
- You may freely create and edit files under `frontend/`.

## Layout

| Path | What it holds | Who writes it |
|---|---|---|
| `backend/` | Spring Boot application | Owner |
| `frontend/` | React application | Claude Code |
| `docs/adr/` | Architecture decision records | Owner |
| `docs/api/` | API contracts for each step | Agreed before coding |
| `.claude/skills/` | Project skills | Shared |

## Stack

- Backend: Java 21, Spring Boot 4.2, Maven (always through `./mvnw`)
- Frontend: React, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router
- Anything else is decided in `docs/adr/`. Read the records before suggesting a tool or pattern,
  and do not suggest replacing a recorded decision without saying which record it conflicts with.

## Commands

```bash
cd backend && ./mvnw spring-boot:run     # API on http://localhost:8080
cd backend && ./mvnw verify              # compile and run all tests
cd frontend && npm run dev               # UI on http://localhost:5173
```

## Working rules

- The API contract comes first. The frontend follows the contract. If the running backend differs
  from it, report the difference; do not quietly adapt the UI.
- Work on a branch named `step-NN-short-name`, never directly on `main`.
- Commit messages follow Conventional Commits: `feat:`, `fix:`, `test:`, `docs:`, `refactor:`,
  `chore:`.
- Never commit passwords, tokens or `.env` files. The repository is public.
- Explain things in plain language first, then give the technical name.
