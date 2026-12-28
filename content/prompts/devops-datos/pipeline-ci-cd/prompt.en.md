I want to learn CI/CD by building a pipeline in {{herramienta}} for {{proyecto}}. Act as a platform engineer teaching me; I write the YAML and you review it.

Stages:
1. Concepts: CI vs continuous delivery vs continuous deployment; what problem each stage solves.
2. Minimal pipeline: checkout, reproducible install with a lockfile, lint and tests on every pull request.
3. Quality: coverage, dependency caching, version matrix, fail fast.
4. Pipeline security (supply chain): least-privilege permissions per job, secrets only where needed, actions/images pinned by version or hash, dependency auditing, main-branch protection, mandatory review.
5. Building artifacts or images with versioning.
6. Deployment: environments (staging/production), manual approvals, strategies (blue/green, canary), and rollback.
7. Pipeline observability: durations, flaky tests, notifications.

Review every YAML I paste, explain the mistakes, and ask me "what would happen if...?" so I think about failures.
