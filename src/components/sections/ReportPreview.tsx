import LogoSymbol from "@/components/brand/LogoSymbol";

const ROWS = [
  { area: "Rastreamento", nota: "Evento de compra não está sendo registrado.", status: "Ajustar", critical: false },
  { area: "Estrutura", nota: "Campanhas separadas por objetivo.", status: "OK", critical: false },
  { area: "Públicos", nota: "Dois públicos disputando o mesmo cliente.", status: "Crítico", critical: true },
  { area: "Criativos", nota: "Mesmos anúncios rodando há meses.", status: "Ajustar", critical: false },
];

const LEGENDA = [
  ["OK", "Funcionando bem"],
  ["Ajustar", "Pode render mais"],
  ["Crítico", "Está perdendo verba"],
];

/**
 * Prévia do relatório. O conteúdo das linhas é só um exemplo e está identificado como tal.
 * Único verde da seção: o status CRÍTICO e seu fio, sobre o bloco preto (nunca sobre off-white).
 */
export default function ReportPreview() {
  return (
    <figure className="m-0 w-full min-w-0">
      <p className="rotulo mb-3 !text-[13px] !leading-5 text-black sm:mb-5 sm:!text-[14px]">Exemplo de uma página do relatório</p>

      <div
        className="relative flex aspect-[4/5] w-full min-w-0 flex-col rounded-bloco justify-between bg-black p-4 text-off sm:aspect-auto sm:justify-start sm:p-10"
        role="img"
        aria-label="Exemplo ilustrativo de uma página do relatório: cada área da conta recebe uma situação, que pode ser OK, Ajustar ou Crítico."
      >
        <header className="flex items-start justify-between gap-4">
          <LogoSymbol decorative className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
          <div className="min-w-0 text-right">
            <p className="rotulo text-off">Relatório de diagnóstico</p>
            <p className="numeral mt-2 text-c500">[Cliente] · [Data]</p>
          </div>
        </header>

        <div className="mt-4 sm:mt-14" aria-hidden="true">
          <div className="rotulo flex justify-between pb-2 !text-[13px] !leading-5 text-off sm:pb-4 sm:!text-[14px]">
            <span>O que olhamos</span>
            <span>Situação</span>
          </div>
          {ROWS.map((r) => (
            <div
              key={r.area}
              className={`flex items-start justify-between gap-3 border-t py-2.5 sm:gap-4 sm:py-5 ${r.critical ? "border-sinal" : "border-g800"}`}
            >
              <div className="min-w-0">
                <p className="text-[15px] leading-5 sm:text-texto-l">{r.area}</p>
                <p className="mt-0.5 text-[12px] leading-4 text-c500 sm:mt-1 sm:text-texto-s sm:leading-5">{r.nota}</p>
              </div>
              <p className={`numeral shrink-0 pt-1 uppercase !text-[13px] ${r.critical ? "text-sinal" : "text-c500"}`}>{r.status}</p>
            </div>
          ))}
        </div>

        <footer className="mt-3 border-t border-g800 pt-3 sm:mt-8 sm:pt-4" aria-hidden="true">
          <p className="rotulo !text-[12px] !leading-4 text-off sm:!text-[14px] sm:!leading-5">Como ler a situação</p>
          <ul className="mt-2 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
            {LEGENDA.map(([nome, desc]) => (
              <li key={nome} className="text-[11px] leading-4 sm:text-texto-s">
                <span className={`numeral uppercase !text-[13px] ${nome === "Crítico" ? "text-sinal" : "text-off"}`}>{nome}</span>
                <span className="block text-c500">{desc}</span>
              </li>
            ))}
          </ul>
        </footer>
      </div>

      <figcaption className="mt-3 text-[13px] leading-4 text-c700 sm:mt-5 sm:text-texto-s sm:leading-5">
        Exemplo ilustrativo. No relatório real, cada área traz os dados e as recomendações da sua conta.
      </figcaption>
    </figure>
  );
}
