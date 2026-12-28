Explain the {{vulnerabilidad}} vulnerability with examples in {{lenguaje}}, with a defensive and educational focus.

Structure (one section at a time, with a comprehension question at the end of each):
1. Intuition: what it is in 5 lines, with an analogy. OWASP Top 10:2025 category and CWE.
2. Root cause: what wrong assumption the code makes.
3. Minimal vulnerable code (under 20 lines) and a high-level explanation of how it's exploited, with no ready-to-use payloads against real systems.
4. Fix: the same code corrected, explaining why the defense works (validation, output encoding, parameterized queries, access control, allowlists, etc.).
5. False defenses: 2 or 3 common "fixes" that aren't enough, and why.
6. Defense in depth: additional controls (headers, framework configuration, monitoring).
7. How to test it: an automated test and what I'd look for in a code review.
8. Mini exercise: a new snippet for me to find and fix the issue.
