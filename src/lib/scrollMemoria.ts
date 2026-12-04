/** Guarda a posição de rolagem e a restaura ao recarregar (F5). */
const CHAVE = "vilane-scroll";

export function iniciarMemoriaDeScroll() {
  try {
    history.scrollRestoration = "manual";
  } catch {
    /* ignora */
  }

  let alvo = 0;
  try {
    alvo = Number(sessionStorage.getItem(CHAVE) || 0);
  } catch {
    /* ignora */
  }

  let restaurando = alvo > 0;
  const inicio = performance.now();

  const tentar = () => {
    if (!restaurando) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, Math.min(alvo, Math.max(max, 0)));
    // Continua tentando até a página ter altura suficiente (fontes e animações) ou 2s
    if (max >= alvo - 2 || performance.now() - inicio > 2000) {
      restaurando = false;
      return;
    }
    requestAnimationFrame(tentar);
  };
  if (restaurando) requestAnimationFrame(tentar);

  // Se o usuário rolar durante a restauração, para de forçar
  const parar = () => {
    restaurando = false;
  };
  window.addEventListener("wheel", parar, { passive: true, once: true });
  window.addEventListener("touchstart", parar, { passive: true, once: true });
  window.addEventListener("keydown", parar, { once: true });

  let t: number | undefined;
  const salvar = () => {
    if (restaurando) return;
    window.clearTimeout(t);
    t = window.setTimeout(() => {
      try {
        sessionStorage.setItem(CHAVE, String(Math.round(window.scrollY)));
      } catch {
        /* ignora */
      }
    }, 100);
  };
  window.addEventListener("scroll", salvar, { passive: true });
  window.addEventListener("pagehide", () => {
    if (restaurando) return;
    try {
      sessionStorage.setItem(CHAVE, String(Math.round(window.scrollY)));
    } catch {
      /* ignora */
    }
  });
}
