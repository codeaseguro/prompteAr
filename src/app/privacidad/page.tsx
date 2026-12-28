import type { Metadata } from "next";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Privacidad" };

export default function Privacy() {
  return (
    <Prose title="Política de privacidad">
      <p>Este sitio no requiere cuenta ni usa cookies de seguimiento. El único script de terceros es el de métricas (Umami, sin cookies).</p>
      <h2>Qué se guarda</h2>
      <ul>
        <li>En tu navegador (localStorage): tus favoritos, tus votos (para no votar dos veces el mismo prompt), el idioma preferido de los prompts y el tema claro/oscuro.</li>
        <li>Estos datos nunca se envían a ningún servidor. Podés borrarlos limpiando los datos del sitio en tu navegador.</li>
        <li>Lo que escribas en las variables de un prompt no se guarda ni se envía: sólo se usa para armar el texto que copiás.</li>
      </ul>
      <h2>Estadísticas de uso</h2>
      <p>
        Usamos Umami, una herramienta de métricas sin cookies que no guarda datos personales ni te sigue entre sitios.
        Registramos datos agregados: páginas visitadas, qué prompts se copian, comparten, guardan o votan (👍/👎, de forma anónima), y qué filtros se usan.
        Nunca registramos lo que escribís en el buscador ni en las variables. Si tu navegador tiene activado
        &quot;Do Not Track&quot;, no se registra nada.
      </p>
      <h2>Al usar un prompt</h2>
      <p>
        Cuando pegás un prompt en un asistente de IA, aplican las políticas de ese servicio. No compartas datos personales,
        credenciales ni código confidencial de tu empresa.
      </p>
    </Prose>
  );
}
