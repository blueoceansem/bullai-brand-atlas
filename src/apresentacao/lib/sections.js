// Montagem das seções: o mesmo código serve à página inteira (main.js)
// e à prévia de uma seção isolada (preview.js).
import { wireReveals } from './motion.js';

// Insere o HTML de cada seção no <main>, na ordem do registro.
export function insertSections(main, sections) {
  for (const s of sections) main.insertAdjacentHTML('beforeend', s.html.trim());
}

// Chama o init de cada seção NA ORDEM DO DOCUMENTO. A ordem importa: o ScrollTrigger
// calcula as posições na ordem de criação, e uma cena presa (pin) criada depois de
// um gatilho que fica abaixo dela deixa esse gatilho na posição errada.
export function initSections(sections, base) {
  for (const s of sections) {
    const root = document.getElementById(s.id);
    if (!root) {
      console.error(`[seção ${s.id}] elemento raiz #${s.id} não encontrado`);
      continue;
    }
    try {
      s.init?.({ ...base, root });
    } catch (err) {
      console.error(`[seção ${s.id}] falha no init`, err);
    }
    wireReveals(root, base);
  }
}
