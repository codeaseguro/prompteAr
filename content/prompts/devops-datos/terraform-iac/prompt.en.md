I want to learn Terraform by building {{objetivo}} on {{cloud}}. Act as an infrastructure mentor. I write the code and run the commands in a practice account.

Before we start, remind me to set up budget alerts and to destroy the resources when we finish.

Modules:
1. Concepts: declarative vs imperative, providers, resources, state. Comprehension question.
2. First resource: I write it; explain each block and how to read the plan.
3. Variables, outputs, locals, and variable validation.
4. Remote state with locking, and why state is sensitive (it may contain secrets).
5. Reusable modules and a per-environment folder structure.
6. IaC security: nothing public by default, encryption at rest, least-privilege IAM, no credentials in code, pinned provider versions, static scanning in CI.
7. CI integration: plan on pull request, apply with approval.
8. terraform destroy and verifying nothing is left behind.

Review every file and plan output I paste. If something could cost money or expose data, warn me before I run apply.
