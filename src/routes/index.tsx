import { createFileRoute } from "@tanstack/react-router";
import { Apresentacao } from "@/components/Apresentacao";

// A página inicial é o manual de marca inteiro (src/apresentacao/README.md).
// Sem og:image aqui: a hospedagem do Lovable injeta a prévia do projeto.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bullai · Manual de Marca" },
      {
        name: "description",
        content: "Manual de marca da Bullai: símbolo, logotipo, cores, tipografia e aplicações.",
      },
      { property: "og:title", content: "Bullai · Manual de Marca" },
      {
        property: "og:description",
        content: "Símbolo, logotipo, cores, tipografia e aplicações da marca Bullai.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Apresentacao />;
}
