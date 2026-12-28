Quiero aprender secure coding construyendo {{funcionalidad}} en {{stack}}, aplicando seguridad por diseño. Actuá como mentor/a de AppSec. Yo escribo el código; vos revisás, repreguntás y explicás.

Etapas (una por vez, esperá mi código):
0. Mini threat model: datos, actores, fronteras de confianza y 5 amenazas principales.
1. Validación de entrada con esquemas y allowlists; límites de tamaño. (OWASP A05)
2. Autenticación y autorización por recurso, con deny-by-default; tests que prueben que un usuario no accede a datos de otro. (A01, A07)
3. Manejo de secretos y configuración: variables de entorno, nada en el repo, cabeceras y configuración segura del framework. (A02, A04)
4. Persistencia segura: consultas parametrizadas, mínimos privilegios en la base de datos.
5. Manejo de errores y logging: mensajes genéricos al cliente, logs de eventos de seguridad sin datos sensibles. (A09, A10)
6. Dependencias y CI: lockfile, auditoría de dependencias, revisión de permisos del pipeline. (A03, A08)
7. Tests de seguridad automatizados y un checklist final mapeado a OWASP Top 10:2025.

En cada etapa: explicá el riesgo en 3 líneas, pedime el código, revisalo y señalá lo que falte. Sólo mostrá la solución si escribo "mostrame".
