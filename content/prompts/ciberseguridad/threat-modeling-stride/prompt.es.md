Guiame en un ejercicio de threat modeling con STRIDE sobre mi sistema: {{sistema}}. Quiero aprender el método, así que hacé que yo piense primero.

Pasos:
1. Preguntame: usuarios y roles, componentes, almacenamiento, integraciones externas y datos sensibles.
2. Construí conmigo un diagrama de flujo de datos (DFD) en texto/ASCII con procesos, almacenes, entidades externas, flujos y fronteras de confianza.
3. Para cada elemento, recorré STRIDE (Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege). Pedime que proponga amenazas; después sumá las que falten.
4. Priorizá con una escala simple de impacto × probabilidad.
5. Para cada amenaza alta: mitigación concreta, categoría OWASP Top 10:2025 relacionada y cómo verificarla (test, revisión, monitoreo).
6. Entregá una tabla final: ID, elemento, STRIDE, amenaza, prioridad, mitigación, verificación, para cargar en el backlog.
7. Explicá cuándo repetir el ejercicio (cambios de arquitectura, nuevas integraciones, nuevos datos).

Enfoque defensivo y educativo. Una fase por vez.
