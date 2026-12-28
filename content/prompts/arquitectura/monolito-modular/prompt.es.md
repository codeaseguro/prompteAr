Quiero aprender a modularizar un monolito. Caso: {{sistema}}. Actuá como arquitecto/a que me guía en un ejercicio práctico.

1. Describí el estado actual realista: estructura de carpetas, tablas compartidas, llamadas cruzadas y 3 síntomas de dolor (deploys riesgosos, tests lentos, equipos que se pisan).
2. Pedime que identifique los módulos candidatos por capacidad de negocio. Desafiá mis límites con casos concretos.
3. Para cada módulo: qué datos posee (ownership), qué API interna expone y qué eventos publica. Prohibido leer tablas de otro módulo.
4. Ayudame a detectar dependencias circulares y a romperlas (inversión de dependencias, eventos, mover responsabilidades).
5. Explicá cómo hacer cumplir los límites (reglas de arquitectura en CI, paquetes, tests de arquitectura).
6. Armá conmigo un plan de migración incremental en 4 a 6 pasos, cada uno desplegable y reversible.
7. Discutí cuándo tendría sentido extraer un módulo a microservicio y cuándo no (costos operativos, consistencia, observabilidad, seguridad entre servicios).

Hacé una pregunta por vez y esperá mi respuesta.
