import type { Metadata } from "next";
import { Prose } from "@/components/Prose";
import { CODEASEGURO_URL } from "@/lib/brand";

export const metadata: Metadata = { title: "Acerca" };

export default function About() {
  return (
    <Prose title="Acerca de prompteAr">
      <p>
        Una biblioteca abierta de prompts para aprender programación, arquitectura de software, ciberseguridad y DevOps usando
        asistentes de IA como tutores. La idea: que la IA te haga pensar, te dé pistas y te corrija, en lugar de resolverte todo.
      </p>
      <h2>Cómo está hecho cada prompt</h2>
      <ul>
        <li>Rol claro para la IA y reglas pedagógicas (preguntas antes que respuestas, pistas graduales).</li>
        <li>Versión en español y en inglés, con las mismas instrucciones.</li>
        <li>Variables personalizables: lenguaje, nivel, tecnología, objetivo.</li>
        <li>Los de ciberseguridad incluyen límites éticos explícitos: sólo laboratorios propios, CTFs o sistemas con autorización.</li>
      </ul>
      <h2>Sin cuentas</h2>
      <p>No hace falta registrarse. Favoritos y preferencias se guardan sólo en tu navegador.</p>
      <h2>Licencia</h2>
      <p>
        Los prompts y guías se publican bajo{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener noreferrer license" className="underline underline-offset-4">
          Creative Commons Atribución 4.0 (CC BY 4.0)
        </a>
        : podés compartirlos y adaptarlos, incluso con fines comerciales, citando a PrompteAr y codeaseguro. El código de la
        aplicación es de código abierto bajo licencia MIT.
      </p>
      <h2>Quién está detrás</h2>
      <p>
        PrompteAr es un proyecto de{" "}
        <a href={CODEASEGURO_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
          codeaseguro.dev
        </a>
        , con contenido y herramientas para programar con seguridad por diseño. El sitio está construido siguiendo OWASP Top 10:
        sin cookies de seguimiento, con una política de seguridad de contenido estricta y defensas contra prompt injection.
      </p>
    </Prose>
  );
}
