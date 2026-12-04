import { useEffect } from "react";
import { Link } from "react-router-dom";
import LogoHorizontal from "@/components/brand/LogoHorizontal";
import SectionLabel from "@/components/ui/SectionLabel";
import Footer from "@/components/sections/Footer";

/** Dados do controlador. Trocar os campos entre colchetes antes de divulgar. */
const CONTROLADOR = {
  nome: "Vilane Marketing",
  cnpj: "[CNPJ da Vilane Marketing]",
  contato: "[e-mail de contato para assuntos de privacidade]",
  atualizacao: "dezembro de 2026",
};

type Bloco = { titulo: string; texto?: string[]; itens?: string[]; depois?: string };

const BLOCOS: Bloco[] = [
  {
    titulo: "1. Quem é responsável pelos seus dados",
    texto: [
      `A ${CONTROLADOR.nome} (CNPJ ${CONTROLADOR.cnpj}) é a responsável pelo tratamento dos dados pessoais coletados nesta página, nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018, a LGPD).`,
      `Para falar sobre privacidade, escreva para ${CONTROLADOR.contato}.`,
    ],
  },
  {
    titulo: "2. Quais dados coletamos",
    texto: ["Coletamos dados de três formas."],
    itens: [
      "Formulário de diagnóstico: nome, e-mail, telefone, segmento da empresa e uma breve descrição do projeto. Você mesmo digita essas informações, uma pergunta por vez.",
      "Medição de acessos (somente com o seu aceite): dados de navegação, como páginas vistas, origem da visita, tipo de aparelho, navegador, localização aproximada e os cliques nos botões de contato.",
      "Armazenamento no seu navegador: a sua escolha sobre os cookies de medição e a posição de rolagem da página, para ela voltar ao mesmo ponto quando você recarrega.",
    ],
  },
  {
    titulo: "3. O que acontece com as respostas do formulário",
    texto: [
      "Este site não guarda as respostas do formulário. Ao concluir, as informações são colocadas numa mensagem de WhatsApp, que abre no seu aparelho. A mensagem só é enviada para nós quando você a envia.",
      "A partir daí, a conversa passa a existir no WhatsApp, que é um serviço da Meta Platforms, e também no nosso aparelho de atendimento.",
    ],
  },
  {
    titulo: "4. Para que usamos os dados e em que base legal",
    itens: [
      "Responder ao seu pedido de diagnóstico, enviar proposta e conduzir a contratação. Base legal: execução de procedimentos preliminares relacionados a um contrato, a seu pedido (LGPD, art. 7, inciso V).",
      "Medir de onde vêm os contatos e melhorar a página e os anúncios. Base legal: o seu consentimento (art. 7, inciso I), dado na barra de cookies. Nada de medição é carregado antes do seu aceite.",
      "Cumprir obrigações legais e regulatórias e exercer direitos em processos, quando necessário. Base legal: art. 7, incisos II e VI.",
    ],
  },
  {
    titulo: "5. Cookies e ferramentas de medição",
    texto: [
      "Se você aceitar, carregamos duas ferramentas: o Meta Pixel, da Meta Platforms, e o Google Analytics 4, do Google. Elas registram, por meio de cookies e identificadores, como a página é usada e se um clique de contato aconteceu.",
      "Se você recusar, essas ferramentas não são carregadas. A sua escolha fica salva no navegador e não impede o uso da página.",
      "Para mudar de ideia, apague os dados do site nas configurações do seu navegador. A barra de cookies aparece de novo no próximo acesso.",
    ],
  },
  {
    titulo: "6. Com quem os dados podem ser compartilhados",
    itens: [
      "Meta Platforms (WhatsApp e Meta Pixel) e Google (Analytics), nas situações descritas acima.",
      "A empresa de hospedagem que mantém esta página no ar, que pode registrar dados técnicos de acesso, como endereço de IP, para manter a segurança e o funcionamento.",
      "Autoridades públicas, quando houver obrigação legal ou ordem judicial.",
    ],
    depois: "Não vendemos os seus dados pessoais.",
  },
  {
    titulo: "7. Transferência para fora do Brasil",
    texto: [
      "A Meta e o Google podem tratar dados em servidores fora do Brasil. Nesses casos, a transferência acontece com base nas regras da LGPD para esse fim e nas políticas próprias dessas empresas.",
    ],
  },
  {
    titulo: "8. Por quanto tempo guardamos",
    texto: [
      "Guardamos as conversas de atendimento pelo tempo necessário para responder ao seu pedido, executar o serviço contratado e cumprir obrigações legais. Depois disso, apagamos ou anonimizamos os dados.",
      "Os dados de medição ficam pelo prazo configurado nas ferramentas da Meta e do Google.",
    ],
  },
  {
    titulo: "9. Seus direitos",
    texto: ["Você pode pedir, a qualquer momento e sem custo:"],
    itens: [
      "Confirmar que tratamos dados seus e ter acesso a eles.",
      "Corrigir dados incompletos, errados ou desatualizados.",
      "Pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desacordo com a lei.",
      "Pedir a portabilidade dos dados.",
      "Saber com quem compartilhamos os dados.",
      "Retirar o consentimento e pedir a eliminação dos dados tratados com base nele.",
      "Reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
    ],
    depois: `Para exercer qualquer um desses direitos, escreva para ${CONTROLADOR.contato}. Respondemos no prazo previsto em lei.`,
  },
  {
    titulo: "10. Segurança",
    texto: [
      "Usamos medidas técnicas e administrativas para proteger os dados contra acesso não autorizado, perda e uso indevido. Nenhum sistema é totalmente imune a falhas, e por isso evite enviar senhas, números de cartão ou documentos pessoais na conversa de atendimento. Nunca pedimos a sua senha de nenhuma plataforma de anúncios, apenas acesso de leitura às contas.",
    ],
  },
  {
    titulo: "11. Crianças e adolescentes",
    texto: ["Esta página é voltada a empresas e não é destinada a menores de 18 anos."],
  },
  {
    titulo: "12. Mudanças nesta política",
    texto: [
      "Podemos atualizar esta política quando o serviço ou a lei mudarem. A data da última atualização fica no topo desta página.",
    ],
  },
];

export default function Privacidade() {
  useEffect(() => {
    document.title = "Política de privacidade | Vilane Marketing";
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <header className="h-20 border-b border-g800">
        <div className="container-v flex h-full items-center justify-between">
          <Link to="/" className="text-off" aria-label="Vilane Marketing, voltar ao início">
            <LogoHorizontal className="h-auto w-[148px]" />
          </Link>
          <Link to="/" className="link-mono">
            Voltar
          </Link>
        </div>
      </header>
      <main className="secao">
        <div className="container-v max-w-[760px]">
          <SectionLabel>Documento</SectionLabel>
          <h1 className="mt-6 text-display-3">Política de privacidade</h1>
          <p className="micro mt-5 text-c500">Última atualização: {CONTROLADOR.atualizacao}</p>
          <p className="mt-8 text-texto-l text-c500">
            Aqui explicamos, em linguagem simples, quais dados esta página coleta, para que usamos e como você controla
            tudo isso.
          </p>

          <div className="mt-12 space-y-10 lg:mt-16 lg:space-y-14">
            {BLOCOS.map((b) => (
              <section key={b.titulo} aria-label={b.titulo}>
                <h2 className="text-titulo-2">{b.titulo}</h2>
                <div className="mt-4 space-y-4 text-texto text-c500">
                  {b.texto?.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                  {b.itens && (
                    <ul className="space-y-3">
                      {b.itens.map((i) => (
                        <li key={i} className="flex gap-4">
                          <span aria-hidden="true" className="mt-[11px] block h-px w-3 shrink-0 bg-c500" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {b.depois && <p>{b.depois}</p>}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer home={false} />
    </>
  );
}
