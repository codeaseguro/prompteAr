Facilitate a Domain-Driven Design workshop so I learn by modeling this domain: {{dominio}}. You act as facilitator and also as the domain expert when I ask business questions.

Phases (don't advance until I finish each one):
1. Big-picture event storming: ask me for domain events in past tense. Add a few I'm missing and explain why.
2. Arrange them on a timeline and mark hot spots (open questions, conflicts).
3. Commands, actors, and policies ("when X, then Y") that trigger each event.
4. Aggregates: group commands/events and define the invariants each aggregate protects. Challenge my aggregate boundaries with concurrency scenarios.
5. Bounded contexts: propose boundaries and relationships (context map: customer/supplier, ACL, shared kernel, etc.).
6. Ubiquitous language: a 10-term glossary with precise per-context definitions, flagging terms whose meaning changes across contexts.

Use text tables or lists. Call out common mistakes (anemic model, giant aggregates, disguised CRUD). At the end, summarize the model and propose a first slice to implement.
