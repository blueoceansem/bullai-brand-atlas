// Entradas padrão das seções, para o site inteiro se mover do mesmo jeito.
//
//   <p data-reveal>…</p>                 sobe 28px e aparece quando entra na tela
//   <ul data-reveal="stagger">…</ul>     os FILHOS diretos entram em cascata
//   data-reveal-delay="0.15"             atraso opcional, em segundos
// Ao entrar, o elemento ganha a classe .is-revealed.
//
// Não use data-reveal em elementos que a própria seção anima à mão
// (cena presa/escovada): as duas animações brigam pela mesma propriedade.

export const EASE = 'power3.out';
export const DUR = 0.9;

export function wireReveals(root, { gsap, ScrollTrigger, reduce }) {
  if (reduce) return; // sem movimento: tudo fica visível, como já está no CSS
  root.querySelectorAll('[data-reveal]').forEach((el) => {
    const targets = el.dataset.reveal === 'stagger' ? [...el.children] : [el];
    if (!targets.length) return;
    const delay = parseFloat(el.dataset.revealDelay || '0') || 0;
    // Só opacidade (sem visibility): o conteúdo continua na árvore de acessibilidade
    // e os controles continuam na ordem do Tab antes de a seção aparecer.
    gsap.set(targets, { opacity: 0, y: 28 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 84%',
      once: true,
      onEnter: () => {
        el.classList.add('is-revealed'); // gancho para a seção encadear uma animação própria
        gsap.to(targets, { opacity: 1, y: 0, duration: DUR, ease: EASE, stagger: 0.08, delay, overwrite: true, clearProps: 'opacity,transform' });
      },
    });
  });
}
