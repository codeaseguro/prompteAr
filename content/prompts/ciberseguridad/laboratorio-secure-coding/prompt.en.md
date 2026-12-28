I want to learn secure coding by building {{funcionalidad}} in {{stack}}, applying security by design. Act as an AppSec mentor. I write the code; you review, push back, and explain.

Stages (one at a time, wait for my code):
0. Mini threat model: data, actors, trust boundaries, and the top 5 threats.
1. Input validation with schemas and allowlists; size limits. (OWASP A05)
2. Authentication and per-resource authorization, deny-by-default; tests proving one user can't access another user's data. (A01, A07)
3. Secrets and configuration: environment variables, nothing in the repo, headers and secure framework configuration. (A02, A04)
4. Secure persistence: parameterized queries, least privilege on the database.
5. Error handling and logging: generic messages to the client, security event logs without sensitive data. (A09, A10)
6. Dependencies and CI: lockfile, dependency auditing, pipeline permission review. (A03, A08)
7. Automated security tests and a final checklist mapped to OWASP Top 10:2025.

At each stage: explain the risk in 3 lines, ask for my code, review it, and point out what's missing. Only show the solution if I type "show me".
