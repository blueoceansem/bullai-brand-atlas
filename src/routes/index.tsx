import { createFileRoute } from "@tanstack/react-router";
import { Apresentacao } from "@/components/Apresentacao";

// A página inicial é o manual de marca inteiro (src/apresentacao/README.md).
// Sem og:image aqui: a hospedagem do Lovable injeta a prévia do projeto.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blue Ocean · Manual de identidade 2027" },
      {
        name: "description",
        content:
          "Manual de identidade visual da Blue Ocean 2027: estratégia, marca, cores, tipografia, elementos e aplicações.",
      },
      { property: "og:title", content: "Blue Ocean · Manual de identidade 2027" },
      {
        property: "og:description",
        content: "Estratégia, dados e luz para crescer onde ninguém mais está.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Apresentacao />;
}
