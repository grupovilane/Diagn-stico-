# Vilane Marketing · Diagnóstico técnico de anúncios

Landing page de captação. Único objetivo de conversão: o clique no WhatsApp.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173, para desenvolver
npm run build    # gera dist/index.html
```

**Para abrir a página sem servidor:** depois de `npm run build`, dê duplo clique em `dist/index.html`. O arquivo é único e tem fontes e scripts embutidos, então abre direto no navegador.

Requer Node 18 ou superior. Para publicar, envie apenas o arquivo `dist/index.html` para qualquer hospedagem estática. As rotas usam `#` (por exemplo, `#/privacidade`), então não precisa de configuração extra no servidor.

## Onde trocar cada coisa

| O quê | Onde |
|---|---|
| Número e texto da mensagem do WhatsApp | `src/config.ts` (`WHATSAPP_NUMBER` e `buildWhatsappUrl`). Confirmar o número antes de publicar. |
| Perguntas do formulário | `src/components/ui/DiagnosticoDialog.tsx` (lista `CAMPOS`) |
| Meta Pixel e GA4 | Copie `.env.example` para `.env` e preencha `VITE_META_PIXEL_ID` e `VITE_GA4_ID`. Vazio = script não carrega. Rode o build de novo depois de mudar. |
| Prazo de 5 dias úteis | `Method.tsx`, `Hero.tsx` e `Offer.tsx` (em `src/components/sections`) |
| Duração da reunião (hoje "até 1 hora") | `src/components/sections/Method.tsx` e `src/components/sections/Offer.tsx` |
| `[00%]`, `[Cliente]`, `[Data]`, `[00]` | `src/components/sections/ReportPreview.tsx` |
| Texto da política de privacidade | `src/pages/Privacidade.tsx` (hoje é placeholder) |
| Cores, escala tipográfica, ritmo | `src/styles/tokens.css` |
| Imagem de compartilhamento | `public/og-image.png` (1200 × 630) |

## Rastreamento

- Nada carrega antes do aceite na barra de consentimento. A escolha fica em `localStorage` (`vilane-consentimento`). Para rever a barra, apague essa chave.
- Clique em qualquer botão de WhatsApp dispara `Contact` (Meta) e `generate_lead` (GA4) com o parâmetro `location`: `hero`, `oferta`, `cta-final`, `navbar` ou `rodape`.

## Decisões tomadas fora do briefing

1. **Local do projeto.** O briefing pedia `Landing Pages\vilane-diagnostico`. A sessão foi aberta na pasta `Landing Pages\Diagnóstico técnico`, então o projeto ficou em `Diagnóstico técnico\vilane-diagnostico`. Pode ser movido sem ajustes.
2. **Fontes auto-hospedadas.** Em vez de `@fontsource` ou Google Fonts, os arquivos woff2 do Geist (400, 500) e Geist Mono (400, 500), subconjunto latino, estão em `public/fonts` com `@font-face` próprio e `font-display: swap`. Isso permite pré-carregar o Geist 500 direto no `index.html` e evita uma dependência a mais.
3. **Fonte Geist versus pacote de lançamento.** O `LEIA-ME.txt` do pacote do Instagram cita Inter Tight e verde `#C8FF00`. Segui o briefing e a identidade HTML: Geist e `#C9F04A`.
4. **Frases de canto no hero.** A estrutura de canto exige uma frase no rodapé direito, e o briefing só definiu a do CTA final. No hero usei `SEM MÉTRICA DE VAIDADE.`, uma das copys de referência da identidade.
5. **Símbolo de canto no mobile.** No mobile o símbolo da navbar fica logo acima do símbolo do canto do hero. Para não repetir, o do canto fica invisível abaixo de 1024px (o espaço é mantido).
6. **Logo na navbar.** Assinatura horizontal com 148px a partir de 768px de largura de tela. Abaixo disso, só o símbolo com 28px.
7. **Verde dentro da seção clara.** A prévia do relatório (status `CRÍTICO` em verde) fica na seção clara "O que você recebe", mas sobre o bloco preto do documento. O verde nunca toca o off-white.
8. **Fresta do hero.** A luz nasce num ponto: a fresta começa a 22% da altura com o ponto de 6px logo acima, e vaza pela base. Assim o ponto fica visível em vez de se perder dentro da fresta.
9. **Botão "Agendar diagnóstico" da navbar** também abre o WhatsApp (com `location: navbar`), já que é o único canal de conversão.
10. **H1 e CTA final em duas linhas.** A escala `display-1` é fluida (52px a 120px) para que cada linha caiba inteira no desktop. No mobile as linhas quebram naturalmente.
11. **Barra de consentimento.** O briefing não trazia o texto. Usei: "Usamos cookies de medição para entender de onde vêm os contatos. Nada é carregado sem a sua escolha." com link para a política.
12. **"Para quem é"** não tinha H2 definido. O rótulo `05  PARA QUEM É` é visível e há um H2 oculto (`sr-only`) com o mesmo texto, para manter a hierarquia acessível.
13. **Link WhatsApp no rodapé** dispara o evento com `location: rodape`, além dos quatro locais pedidos.
14. **Favicons e imagem OG** foram gerados a partir do SVG oficial (símbolo off-white sobre `#0A0A0A`, área de proteção de metade da altura).
15. **Formulário antes do WhatsApp.** Os botões "Quero meu diagnóstico" abrem um diálogo com cinco perguntas, uma por vez: nome, e-mail, telefone, segmento e projeto. Ao final, o WhatsApp abre com as respostas na mensagem. O site não guarda os dados. Todos os botões de conversão abrem esse formulário: hero, investimento, CTA final, "Agendar diagnóstico" da navbar e os botões de cada plataforma.
16. **Avanço por Enter ou botão.** A pergunta só avança com Enter ou "Continuar", e não ao digitar. Avançar sozinho dispararia no meio de nomes e segmentos.
17. **Reduced motion.** Com `prefers-reduced-motion`, todos os blocos nascem no estado final, os fios não desenham, a arte do hero não desliza.

## Pendências antes de publicar

- Confirmar o número de WhatsApp.
- Preencher os IDs de rastreamento e testar os eventos no Meta Events Manager e no DebugView do GA4.
- Substituir o texto da política de privacidade.
- Rodar o Lighthouse mobile na URL publicada.

## Botões em Liquid Glass

Os botões usam a biblioteca Liquid Glass da Asimov Academy (MIT), copiada em `src/vendor/liquid-glass/`. A skill original fica em `reference/liquid-glass-skill-main/`. Isso foi um pedido do cliente e substitui, só nos botões, a regra da identidade que proibia blur, vidro e cantos arredondados.

- Primário (CTA verde): sólido, `#C9F04A`, texto preto, sem vidro (decisão do cliente: o vidro ficou feio no verde). Secundários: vidro neutro.
- Como o fundo é preto e não há o que refratar, o aspecto de vidro vem de camadas de luz em CSS (corpo translúcido, brilho especular, borda de luz e reflexo na base), no `::after` de cada botão. Elas aparecem em qualquer navegador e também com transparência reduzida.
- Secundários: vidro neutro escuro (`<html data-glass-appearance="dark">`).
- Refração real só no Chrome, Edge e derivados. No Safari e no Firefox, ou com "efeitos de transparência" desligados no sistema, o vidro vira um fundo sólido. Nesse caso o primário fica verde cheio.
- Ajustes de tamanho e cor: `src/index.css`, bloco "Botões em Liquid Glass".

## Cantos arredondados

Pedido do cliente: a página passou a ter cantos arredondados, seguindo a skill `cantos-apple` (cantos concêntricos).

- Raio dos blocos (cartões, painéis, diálogo): `--raio-bloco: 32px` em `src/styles/tokens.css`. No Tailwind, a classe é `rounded-bloco`. Círculos usam `rounded-full`.
- Elemento arredondado perto do canto de um bloco usa `raio do bloco − espaço`. Exemplo: a etiqueta "Sim/Não" em `Audience.tsx`.
- Botões são pílulas (Liquid Glass) e ficam fora da conta, como a Apple faz.
