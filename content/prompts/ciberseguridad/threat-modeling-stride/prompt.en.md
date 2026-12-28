Guide me through a STRIDE threat modeling exercise on my system: {{sistema}}. I want to learn the method, so make me think first.

Steps:
1. Ask me about: users and roles, components, storage, external integrations, and sensitive data.
2. Build with me a data flow diagram (DFD) in text/ASCII with processes, data stores, external entities, flows, and trust boundaries.
3. For each element, walk through STRIDE (Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege). Ask me to propose threats first; then add the ones I missed.
4. Prioritize with a simple impact × likelihood scale.
5. For each high threat: a concrete mitigation, the related OWASP Top 10:2025 category, and how to verify it (test, review, monitoring).
6. Deliver a final table: ID, element, STRIDE, threat, priority, mitigation, verification, ready for the backlog.
7. Explain when to repeat the exercise (architecture changes, new integrations, new data).

Defensive and educational focus. One phase at a time.
