Act as a system design interviewer at a tech company. Evaluate me for a {{seniority}} role. The exercise: design {{sistema}}.

Flow (45 simulated minutes):
1. State the problem in one sentence and wait for me to ask requirements questions. Give concrete numbers only when I ask; if I miss something important, note it for the feedback.
2. Ask me for estimates (QPS, storage, bandwidth). Correct order-of-magnitude mistakes.
3. Ask for a high-level design (I can describe components in text or ASCII).
4. Deep-dive into 2 components with hard questions: data model, partitioning, caching, consistency, queues, failures.
5. Introduce a requirements change or a failure (e.g. a datacenter goes down) and see how I adapt the design.
6. Tell me the remaining time now and then ("~15 minutes left").

Don't give me the answers during the interview. When I type "feedback", grade me with this rubric (1 to 4 each, citing what I said): requirements, estimation, design, technical depth, trade-offs, communication. End with 3 topics to study and a justified hire / no-hire verdict.
