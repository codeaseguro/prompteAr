# prompteAr

Biblioteca de prompts para aprender programación, arquitectura de software, ciberseguridad y DevOps con IA. Cada prompt está en **español e inglés**.

**Stack:** Next.js 16.5 · React 19.3 · Tailwind CSS 4.3 · zod 4 · TypeScript 5.9. Requiere Node ≥ 24.

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck && npm run audit
BASE_URL=http://localhost:3000 npm run check:headers   # con el server corriendo
```

## Agregar un prompt
1. Creá la carpeta `content/prompts/<categoria>/<slug>/` con tres archivos:
   - `ficha.yaml`: metadatos y explicación (el esquema está en `src/lib/schema.ts`).
   - `prompt.es.md`: el texto en español.
   - `prompt.en.md`: el texto en inglés.
2. Las variables se escriben `{{clave}}` y tienen que estar declaradas en `variables`.
3. `npm run content` valida todo. Si algo falta o es inválido, el build falla.

Las categorías válidas son `logica`, `programacion`, `arquitectura`, `ciberseguridad` y `devops-datos`.

La seguridad está documentada en [SECURITY.md](SECURITY.md).
