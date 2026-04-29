import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/acai-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Açaí Petróleo Distribuidora — Combustível no Pará" },
      { name: "description", content: "Distribuidora 100% paraense com 30 anos de história, frota própria e logística de combustíveis para todo o Pará." },
      { property: "og:title", content: "Açaí Petróleo Distribuidora" },
      { property: "og:description", content: "Combustível que move o Pará com tradição familiar, estrutura própria e operação regional." },
    ],
  }),
  component: HomePage,
});
