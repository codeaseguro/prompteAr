import type { Metadata } from "next";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Términos de uso" };

export default function Terms() {
  return (
    <Prose title="Términos de uso">
      <p>Los prompts se ofrecen con fines educativos, tal cual, sin garantías. Las respuestas de una IA pueden contener errores: verificá siempre.</p>
      <h2>Uso ético</h2>
      <ul>
        <li>Los prompts de ciberseguridad son para aprendizaje defensivo, laboratorios propios, CTFs y sistemas en los que tengas autorización por escrito.</li>
        <li>Está prohibido usarlos para atacar, acceder o dañar sistemas de terceros.</li>
      </ul>
    </Prose>
  );
}
