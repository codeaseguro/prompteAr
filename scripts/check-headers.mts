/**
 * Verifica las cabeceras de seguridad contra un servidor en marcha (OWASP A02).
 * Uso: npm run build && npm start &  →  BASE_URL=http://localhost:3000 npm run check:headers
 */
const base = process.env.BASE_URL ?? "http://localhost:3000";
const paths = ["/", "/prompts/logica", "/prompts/programacion/tutor-socratico?lang=en", "/no-existe"];

const required: Record<string, (v: string) => boolean> = {
  "content-security-policy": (v) =>
    /script-src[^;]*'nonce-/.test(v) &&
    !/script-src[^;]*'unsafe-inline'/.test(v) &&
    v.includes("frame-ancestors 'none'") &&
    v.includes("object-src 'none'"),
  "strict-transport-security": (v) => v.includes("max-age="),
  "x-content-type-options": (v) => v === "nosniff",
  "referrer-policy": (v) => v === "strict-origin-when-cross-origin",
  "permissions-policy": (v) => v.includes("camera=()"),
  "x-frame-options": (v) => v === "DENY",
};

let failed = false;
for (const path of paths) {
  const res = await fetch(base + path, { redirect: "manual" });
  for (const [name, ok] of Object.entries(required)) {
    const v = res.headers.get(name);
    if (!v || !ok(v)) {
      failed = true;
      console.error(`✖ ${path}: cabecera ${name} ausente o inválida (${v ?? "—"})`);
    }
  }
  if (res.headers.get("x-powered-by")) {
    failed = true;
    console.error(`✖ ${path}: expone x-powered-by`);
  }
}
if (failed) process.exit(1);
console.log(`✔ Cabeceras de seguridad OK en ${paths.length} rutas`);
