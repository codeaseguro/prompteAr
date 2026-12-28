import type { Metadata } from "next";
import { Prose } from "@/components/Prose";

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
    </Prose>
  );
}
