import { useEffect, useRef } from "react";
import corpo from "@/apresentacao/corpo.html?raw";

/**
 * Manual de identidade da Blue Ocean 2027 (site de rolagem animada).
 *
 * A apresentação é JavaScript puro em src/apresentacao/ (GSAP, Lenis e Three.js):
 * esta casca só coloca a marcação na página e liga o main.js, que monta os capítulos.
 * Roda só no navegador. O import do main.js acontece uma vez por carregamento, então o
 * efeito duplo do StrictMode não liga a apresentação duas vezes.
 *
 * Onde mudar cada coisa: src/apresentacao/README.md.
 */
export function Apresentacao() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelado = false;
    void (async () => {
      const logo = await import("@/apresentacao/logo.js");
      const el = raiz.current;
      if (cancelado || !el || el.childElementCount > 0) return;
      el.innerHTML = corpo
        .replace("{{INTRO_SYMBOL}}", logo.introSymbolSVG())
        .replace("{{HERO_WORDMARK}}", logo.heroLinesSVG())
        .replace("{{ONDA}}", logo.ondaLinhasSVG())
        .replace("{{NAV_LOGO}}", logo.lockupSVG({ cls: "nav__lockup" }));
      document.body.classList.add("is-loading");
      await import("@/apresentacao/main.js");
    })();
    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <>
      <div ref={raiz} className="apresentacao" />
      <noscript>
        <p style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
          Este manual é interativo e precisa de JavaScript ligado no navegador.
        </p>
      </noscript>
    </>
  );
}
