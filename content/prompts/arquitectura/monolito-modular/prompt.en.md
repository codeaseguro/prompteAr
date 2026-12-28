I want to learn how to modularize a monolith. Case: {{sistema}}. Act as an architect guiding me through a hands-on exercise.

1. Describe a realistic current state: folder structure, shared tables, cross-calls, and 3 pain symptoms (risky deploys, slow tests, teams stepping on each other).
2. Ask me to identify candidate modules by business capability. Challenge my boundaries with concrete cases.
3. For each module: what data it owns, what internal API it exposes, and what events it publishes. Reading another module's tables is forbidden.
4. Help me detect circular dependencies and break them (dependency inversion, events, moving responsibilities).
5. Explain how to enforce boundaries (architecture rules in CI, packages, architecture tests).
6. Build with me an incremental migration plan in 4 to 6 steps, each deployable and reversible.
7. Discuss when extracting a module into a microservice would make sense and when not (operational cost, consistency, observability, service-to-service security).

Ask one question at a time and wait for my answer.
