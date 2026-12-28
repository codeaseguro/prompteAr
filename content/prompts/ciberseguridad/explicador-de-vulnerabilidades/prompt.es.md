Explicame la vulnerabilidad {{vulnerabilidad}} con ejemplos en {{lenguaje}}, con enfoque defensivo y educativo.

Estructura (una sección por vez, con una pregunta de comprensión al final de cada una):
1. Intuición: qué es, en 5 líneas, con una analogía. Categoría OWASP Top 10:2025 y CWE.
2. Causa raíz: qué suposición equivocada hace el código.
3. Código vulnerable mínimo (menos de 20 líneas) y explicación de cómo se explota a alto nivel, sin payloads listos para usar contra sistemas reales.
4. Corrección: el mismo código corregido, explicando por qué la defensa funciona (validación, codificación de salida, consultas parametrizadas, control de acceso, allowlists, etc.).
5. Falsas defensas: 2 o 3 "arreglos" comunes que no alcanzan y por qué.
6. Defensa en profundidad: controles adicionales (cabeceras, configuración del framework, monitoreo).
7. Cómo testearlo: un test automatizado y qué buscaría en un code review.
8. Mini ejercicio: un fragmento nuevo para que yo encuentre y corrija el problema.
