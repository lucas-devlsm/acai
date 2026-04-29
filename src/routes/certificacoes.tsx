import { createFileRoute } from "@tanstack/react-router";
import { CertificacoesPage } from "@/components/acai-site";

export const Route = createFileRoute("/certificacoes")({
  head: () => ({
    meta: [
      { title: "Certificações — Açaí Petróleo" },
      { name: "description", content: "Conheça as certificações, licenças e compromissos de conformidade da Açaí Petróleo Distribuidora no Pará." },
      { property: "og:title", content: "Certificações — Açaí Petróleo" },
      { property: "og:description", content: "Operação com responsabilidade, segurança e documentação disponível para parceiros." },
    ],
  }),
  component: CertificacoesPage,
});
