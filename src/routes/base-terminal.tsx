import { createFileRoute } from "@tanstack/react-router";
import { BaseTerminalPage } from "@/components/acai-site";

export const Route = createFileRoute("/base-terminal")({
  head: () => ({
    meta: [
      { title: "Base & Terminal — Açaí Petróleo" },
      { name: "description", content: "Infraestrutura própria, base estratégica e operação 24h para abastecer o Pará com segurança e eficiência." },
      { property: "og:title", content: "Base & Terminal — Açaí Petróleo" },
      { property: "og:description", content: "Conheça a estrutura operacional que sustenta a distribuição de combustíveis da Açaí Petróleo." },
    ],
  }),
  component: BaseTerminalPage,
});
