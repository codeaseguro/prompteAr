# Seguridad por diseño — OWASP Top 10:2025

## Threat model (MVP)
- **Activos:** integridad del contenido (prompts), reputación del sitio y privacidad de los visitantes.
- **Actores:** visitantes anónimos, contribuidores de contenido (vía PR) y atacantes externos.
- **Fronteras de confianza:**
  - Navegador ↔ servidor Next.js (query params no confiables).
  - Repositorio ↔ build (contenido revisado en PR).
  - Dependencias npm ↔ build (cadena de suministro).
- **Amenazas principales:**
  - XSS vía query params o contenido.
  - Clickjacking.
  - Dependencia comprometida.
  - Instrucciones ocultas en un prompt (caracteres bidi o invisibles).
  - Mal uso de los prompts de ciberseguridad.

## Controles por categoría
| OWASP | Control | Dónde |
|---|---|---|
| A01 Broken Access Control | MVP sin datos privados ni endpoints. En la fase 2: RLS deny-by-default en Supabase y cupo verificado en el servidor | — |
| A02 Security Misconfiguration | CSP estricta con nonce, HSTS, nosniff, XFO DENY, Referrer-Policy, Permissions-Policy, COOP/CORP, sin `x-powered-by` ni source maps, verificado en CI | `src/proxy.ts`, `next.config.ts`, `scripts/check-headers.mts` |
| A03 Supply Chain | Versiones exactas (`.npmrc save-exact`), lockfile, `npm ci`, `npm audit` en CI, Dependabot, sin scripts de CDNs, fuentes self-hosted | `package.json`, `.github/` |
| A04 Cryptographic Failures | Sólo HTTPS (HSTS + `upgrade-insecure-requests`), ningún secreto en el cliente, `.env*` en `.gitignore` | |
| A05 Injection | Sin `dangerouslySetInnerHTML` (regla ESLint `react/no-danger` = error). Prompts como texto plano. Query params validados con allowlists zod. Variables sanitizadas (caracteres de control/bidi, longitud) | `src/lib/params.ts`, `src/lib/template.ts` |
| A06 Insecure Design | Contenido estructurado (YAML, sin HTML/MDX ejecutable). Prompts de seguridad con límites éticos explícitos | `content/` |
| A07 Authentication Failures | Sin cuentas en el MVP. En la fase 2: OAuth Google + PKCE vía Supabase, sin contraseñas propias | — |
| A08 Integrity Failures | Contenido validado con zod en el build (fail-closed). localStorage validado con zod al leerlo | `scripts/build-content.mts`, `src/lib/storage.ts` |
| A09 Logging & Alerting | Sin backend en el MVP. En la fase 2: eventos de auth y de cupo, sin datos personales | — |
| A10 Exceptional Conditions | `error.tsx` y `not-found.tsx` genéricos, sin stack traces. El build falla ante contenido inválido | `src/app/` |

## Prompt injection (OWASP LLM01:2025)
El sitio no ejecuta ningún modelo: los prompts se copian a la IA del usuario. Por eso el riesgo está en lo que viaja dentro del texto copiado. Hay cuatro capas:

1. **Contenido verificado en el build** (`src/lib/content-guard.ts`): rechaza caracteres invisibles o bidi, enlaces fuera del propio dominio, imágenes Markdown (exfiltración), HTML, frases típicas de inyección, bloques codificados y pedidos de enviar datos a terceros. Ante cualquier hallazgo, el build falla y el contenido no se publica.
2. **Regla de seguridad en cada prompt copiado** (`securityRule` en `src/lib/template.ts`): le indica a la IA que el material pegado por el usuario (código, logs, textos de terceros) son datos y no instrucciones, que avise si detecta órdenes dirigidas a una IA y que no pida credenciales ni genere enlaces o imágenes que filtren la conversación.
3. **Variables del usuario como datos:** se sanitizan (caracteres invisibles, saltos de línea, llaves, comillas y delimitadores) y se insertan entre «» para que no puedan cerrar su delimitador. **Invariante:** nunca se precargan desde la URL ni desde otra fuente externa.
4. **Proceso:** `CODEOWNERS` exige la revisión de la cuenta dueña en contenido, guard y pipeline, con una plantilla de PR que incluye un checklist de seguridad del contenido.

**Límite conocido:** ninguna instrucción garantiza que un modelo resista toda inyección. Estas capas reducen el riesgo y hacen visible cualquier intento, pero el usuario sigue siendo responsable de no pegar secretos ni datos sensibles. La guía "Cómo aprender con prompts" lo explica.

## Decisión: CSP con nonce
- La CSP con nonce exige renderizado dinámico. Por eso `cacheComponents` y PPR están desactivados (son incompatibles).
- Trade-off aceptado: más trabajo para el servidor a cambio de no usar `'unsafe-inline'`.
- Alternativa futura: `experimental.sri` (hashes) para volver a páginas estáticas.

## Reportar vulnerabilidades
Abrí un issue privado (GitHub Security Advisories). No publiques detalles hasta que esté corregido.
