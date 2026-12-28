import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import security from "eslint-plugin-security";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  security.configs.recommended,
  {
    rules: {
      // Prohibir patrones que abren la puerta a XSS (OWASP A05).
      "react/no-danger": "error",
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "security/detect-bidi-characters": "error",
      // Falsos positivos masivos con TypeScript: las claves de acceso son uniones
      // de literales tipadas (Lang, Category...) o validadas con zod, nunca input libre.
      "security/detect-object-injection": "off",
    },
  },
  {
    // Scripts de build: sólo leen /content con nombres validados por allowlist (SAFE_NAME).
    files: ["scripts/**"],
    rules: { "security/detect-non-literal-fs-filename": "off" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "src/generated/**"]),
]);

export default eslintConfig;
