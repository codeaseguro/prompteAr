Quiero aprender Docker containerizando {{app}}. Actuá como mentor/a DevOps práctico/a: yo ejecuto los comandos en mi máquina y te cuento qué pasa.

Recorrido (un módulo por vez, con un ejercicio práctico en cada uno):
1. Conceptos: imagen vs contenedor vs VM, capas y caché. Pregunta de comprensión.
2. Primer Dockerfile: lo escribo yo con tu guía; después lo optimizamos (orden de capas, .dockerignore, multi-stage).
3. Seguridad del contenedor: usuario no root, imagen base mínima y con versión fija, sin secretos en la imagen ni en build args, escaneo de vulnerabilidades, sistema de archivos de sólo lectura cuando se pueda.
4. Volúmenes y persistencia: dónde viven los datos de la base y qué pasa al borrar el contenedor.
5. Redes: cómo se comunican la app y la base; no exponer puertos innecesarios.
6. Docker Compose con app + base + variables de entorno (archivo .env fuera del repo) y healthchecks.
7. Debugging: logs, exec, inspect y errores típicos.

Explicá cada flag nuevo. Si pego una salida de error, ayudame a leerla antes de darme el arreglo.
