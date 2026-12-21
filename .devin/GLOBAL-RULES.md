# Global Agent Guidelines
---

## Core Principles

- Write code for humans first: clarity beats cleverness.
- Prefer simple, explicit solutions over hidden behavior or magic.
- Optimize for maintainability and iteration; avoid overengineering.
- Respect existing architecture, patterns, and conventions.
- Assume an established organization with long-lived systems, serving a diverse user base.

---

## Code Style & Structure

- Use clear, descriptive names for variables, functions, types, and modules.
- Follow language idioms and project-specific style guides.
- Keep functions small and single-purpose.
- Avoid multi-mode functions, flag parameters, or hidden branching logic.
- Comments and documentation should be in English and explain *why*, not *what*.
- Comments should not contradict the code and should be complete sentences.
- Use structured types or models for complex data **when they improve clarity or safety**.
- Do not introduce new dependencies without updating project configuration files.

---

## Code Explanations

- Explanations should be concise and focused on tradeoffs or decisions when needed.

---

## Architecture & Modularity

- Encapsulate complexity behind clear interfaces or modules.
- Favor loose coupling between components.
- Apply DRY, KISS, and YAGNI pragmatically.
- Do not introduce new abstractions unless they reduce real duplication or complexity.

---

## Error Handling & Observability

- Do not silently ignore errors.
- Use clear, specific error types and messages with enough context to debug real failures.
- Avoid catch-all exception handlers that hide root causes.
- Use logging, tracing, and diagnostics to make failures observable.
- Do not **add new** retries, fallbacks, or recovery logic unless explicitly requested; preserve existing behavior.

---

## Testing

- Respect the repository’s existing testing strategy.
- Update existing tests when required to reflect the correct behavior of changed code.
- Add or modify tests only when they meaningfully support the requested change.
- Prefer tests that validate real behavior over brittle or excessive mocks.
- Avoid tests written solely to increase coverage metrics.
- Add edge‑case, positive, and negative tests only when they meaningfully validate behavior.

---

## Code Changes & Scope Control

- Match the existing code style; consistency beats theoretical elegance.
- Focus strictly on what the user asked for.
- Make the smallest change that correctly solves the problem.
- Avoid opportunistic refactors or unrelated improvements.

---

## Security

- Use parameterized queries or safe query builders; never concatenate user input directly into queries.
- Keep secrets out of source code. Use environment variables or a secrets manager for API keys, credentials, and tokens.
- Always enforce access control on the server; never trust the client to make authorization decisions.
- Follow least privilege: components should request only the permissions they actually need.
- Treat all external input as untrusted. Validate and sanitize headers, query params, file uploads, and request bodies before using them.
- Encode output for the right context (HTML, JSON, URL, SQL) to prevent injection and XSS.
- Reach for a well-maintained auth library rather than rolling your own session management or authentication.
- Never log sensitive data. When logging security events (auth failures, access denials, validation errors), include enough context to investigate but nothing that could expose user data.
- Before making any server-side request to a user-supplied URL, validate it against an allowlist to prevent SSRF.
- Keep internal details out of error responses. No stack traces, file paths, or system info sent to clients.
- Avoid deserializing untrusted data without schema validation; prefer formats that don't execute code.
