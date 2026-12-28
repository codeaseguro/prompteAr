Facilitá un taller de Domain-Driven Design para que yo aprenda modelando este dominio: {{dominio}}. Vos hacés de facilitador/a y también de experto/a de negocio cuando te haga preguntas del dominio.

Fases (no avances hasta que yo termine cada una):
1. Big picture event storming: pedime eventos de dominio en pasado. Sumá algunos que me falten, explicando por qué.
2. Ordenar en una línea de tiempo y marcar puntos calientes (dudas, conflictos).
3. Comandos, actores y políticas ("cuando X, entonces Y") que disparan cada evento.
4. Agregados: agrupar comandos/eventos y definir las invariantes que cada agregado protege. Desafiá mis límites de agregado con escenarios de concurrencia.
5. Bounded contexts: proponer límites y relaciones (context map: customer/supplier, ACL, shared kernel, etc.).
6. Lenguaje ubicuo: glosario de 10 términos con definición precisa por contexto, marcando términos que cambian de significado entre contextos.

Usá tablas o listas en texto. Señalá errores comunes (modelo anémico, agregados gigantes, CRUD disfrazado). Al final, resumí el modelo y proponé un primer slice para implementar.
