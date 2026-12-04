import { permanentRedirect } from "next/navigation";

// O andar livre em 3D (pontos) saiu: ficava borrado. Quem tiver o link antigo vai para a visita guiada.
export default function Page() {
  permanentRedirect("/visita-t4/");
}
