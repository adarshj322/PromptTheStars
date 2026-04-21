# AGENTS.md — Instructions for AI Coding Agents

## Project: RishiAI (PromptTheStars)

Hyper-personalized Vedic astrology web app with Spring Boot backend, Angular frontend, PostgreSQL+pgvector, and MCP-based astrological computation.

## Quick Start
```bash
docker-compose up -d --build
# Backend: http://localhost:8080 | Frontend: http://localhost:4200 | DB: localhost:5432
```

## Build Commands
- **Full rebuild**: `docker-compose up -d --build`
- **Backend only**: `cd backend && mvn clean package -DskipTests`
- **Frontend only**: `cd frontend && npm install && ng build`

## Architecture Rules
1. **ALWAYS use Controller → Service → Repository pattern** for new features
2. Business logic MUST NOT live in controllers — extract to `@Service` classes
3. JPA `@Entity` classes go in `entity/` package, DTOs/records in `model/` package
4. Use Lombok `@Data` on entities, `@PrePersist` for auto-timestamps

## Spring AI Rules
1. `ChatClient` is built via `ChatClient.Builder` — never instantiate directly
2. MCP tools are auto-wired via `List<ToolCallbackProvider>` — add new tools to `rishi-ai-mcp` Python package, not Java code
3. RAG retrieval uses `QuestionAnswerAdvisor` — do not implement custom vector search logic
4. System prompts are currently inline in `ChatController` — keep them there until extraction is explicitly requested

## Frontend Rules
1. Use `deep-chat` web component for chat — do NOT replace with custom chat UI
2. Use Angular Material components for forms, cards, buttons
3. Follow the "Celestial Intelligence" design system (see `.kilo/memory-bank/design-system.md`)
4. Use `CUSTOM_ELEMENTS_SCHEMA` for any web component integration

## Database Rules
1. `ddl-auto: update` is enabled — JPA handles schema migration automatically
2. Use `pgvector` for any vector/embedding storage — never implement custom vector logic
3. All new tables should follow `snake_case` naming convention via `@Table(name = "...")`

## Security Rules
1. **NEVER commit API keys** to source — use environment variables
2. **NEVER log secrets or credentials** in any code
3. Use `@CrossOrigin(origins = "*")` only during MVP development

## Current Iteration: 2 (User Profiles & BTR Foundation)
- See `.kilo/memory-bank/implementation-roadmap.md` for full task list
- Priority: Create `UserProfileRepository`, `UserProfileService`, `UserProfileController`
- The `UserProfile` entity already exists in `entity/UserProfile.java`

## Key Files to Read First
- `.kilo/memory-bank/project-context.md` — tech stack, how to run, directory structure
- `.kilo/memory-bank/architecture.md` — API endpoints, DB schema, Spring AI pipeline
- `.kilo/memory-bank/domain-logic.md` — BTR, RAG, Confidence Threshold algorithms
- `.kilo/memory-bank/design-system.md` — UI/UX design rules (colors, typography, glassmorphism)
- `.kilo/memory-bank/coding-conventions.md` — patterns, naming, security

## Known Issues
- No Service layer exists yet (logic in controllers) — refactor when adding new features
- Frontend Transit Pulse widget shows hardcoded data — do not trust its output
- API URLs are hardcoded to localhost:8080 in frontend — will need Angular environments
- `spring-boot-starter-websocket` is declared but unused — do not add WebSocket code unless explicitly asked