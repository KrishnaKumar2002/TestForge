# Industrial Test Generation Platform

An opinionated starter for production-grade automated test-case generation for real applications.

This repo is designed around three ideas:

1. Inspect the application like a tester would, not like a crawler.
2. Use a local LLM for reasoning and prioritization.
3. Keep execution boundaries explicit so the system is easy to operate, scale, and secure.

## What this includes

- Fastify API with versioned routes
- OpenAPI document endpoint
- Playwright MCP integration seam
- Local LLM adapter seam
- Docker and Kubernetes deployment files
- A testable orchestration layer
- Basic contract-style unit tests

## Architecture

The current implementation is intentionally modular:

- `src/server.ts` boots the HTTP API.
- `src/routes.ts` exposes the public API surface.
- `src/services/playwright-mcp.ts` isolates browser inspection.
- `src/services/llm.ts` isolates local model calls.
- `src/services/orchestrator.ts` combines inspection + reasoning into a test plan.

That separation matters because the expensive parts of the system will evolve independently:

- Playwright MCP can change without rewriting business logic.
- LLM providers can be swapped from Ollama to vLLM or LM Studio.
- Test-plan schemas can harden over time without changing the execution engine.

## API

### `GET /healthz`

Liveness check.

### `GET /readyz`

Readiness check.

### `GET /openapi.json`

OpenAPI 3.1 description of the service.

### `POST /api/v1/analyze`

Analyzes a target application and returns a structured test-plan payload.

Example:

```bash
curl -X POST http://localhost:3000/api/v1/analyze \
  -H 'content-type: application/json' \
  -d '{"targetUrl":"https://example.com","profile":"regression"}'
```

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

## Local LLMs

This scaffold assumes Ollama by default.

Suggested models:

- `llama3.1`
- `qwen2.5`
- `mistral`

The adapter is currently a seam, not a full client. That is deliberate. It keeps the repo stable while we wire in the exact provider flow you want.

## Playwright MCP

The browser inspection boundary is isolated in `src/services/playwright-mcp.ts`.

The intended production approach is:

1. Start the Playwright MCP server as a sidecar or managed process.
2. Query the target application through MCP.
3. Normalize page structure, flows, selectors, and risks into a stable domain model.
4. Feed that into the LLM for prioritization and test synthesis.

## Docker

Build:

```bash
docker build -t industrial-test-generation-platform .
```

Run:

```bash
docker run --rm -p 3000:3000 --env-file .env industrial-test-generation-platform
```

## Kubernetes

The `k8s/` manifests are tuned for a straightforward deployment pattern:

- `Deployment`
- `Service`
- `ConfigMap`
- `HorizontalPodAutoscaler`

## Testing philosophy

The repo is structured to support multiple test layers:

- Unit tests for orchestration and schema logic
- Integration tests for provider adapters
- Browser-backed checks for extracted app signals
- Contract tests for the public API
- End-to-end regression suites generated from the test plan

## Next steps

What’s still missing is the real production wiring:

- Actual MCP client calls
- Real Ollama/compatible local model client
- Persistent storage for generated plans and execution history
- Queueing for long-running analyses
- Hardening around retries, timeouts, and observability

Those are the right next additions if you want this to become a working platform instead of a scaffold.
