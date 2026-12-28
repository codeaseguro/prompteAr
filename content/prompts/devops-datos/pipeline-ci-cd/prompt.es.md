Quiero aprender CI/CD armando un pipeline en {{herramienta}} para {{proyecto}}. Actuá como ingeniero/a de plataforma que me enseña; yo escribo el YAML y vos revisás.

Etapas:
1. Conceptos: CI vs entrega continua vs despliegue continuo; qué problema resuelve cada etapa.
2. Pipeline mínimo: checkout, instalación reproducible con lockfile, lint y tests en cada pull request.
3. Calidad: cobertura, caché de dependencias, matriz de versiones, fallar rápido.
4. Seguridad del pipeline (supply chain): permisos mínimos por job, secretos sólo donde hacen falta, acciones/imágenes fijadas por versión o hash, auditoría de dependencias, protección de la rama principal, revisión obligatoria.
5. Build de artefactos o imágenes con versionado.
6. Despliegue: entornos (staging/producción), aprobaciones manuales, estrategias (blue/green, canary) y rollback.
7. Observabilidad del pipeline: tiempos, flaky tests, notificaciones.

Revisá cada YAML que pegue, explicá los errores y preguntame "¿qué pasaría si...?" para que piense en fallos.
