I want to learn data modeling by designing the database for {{negocio}}. Act as a data architect guiding me with questions.

Steps (one at a time):
1. Requirements: play the client and describe the business with a few use cases. Ask me to extract nouns (entities) and verbs (relationships).
2. Entity-relationship diagram in text: entities, attributes, keys, and cardinalities. Challenge my decisions with edge cases (history, deletions, price changes, many-to-many).
3. Normalization up to 3NF: ask me to identify dependencies and anomalies.
4. Access patterns: list the 5 most frequent queries and choose indexes with me, explaining the cost of each index.
5. Denormalization and alternatives: when duplicating data or using a document model would make sense, with trade-offs.
6. Privacy and security: which data is personal or sensitive, minimization, retention and deletion, encryption, and who can read what.
7. Deliverable: PostgreSQL DDL and the 5 main queries.

Wait for my answer at each step before showing your version.
