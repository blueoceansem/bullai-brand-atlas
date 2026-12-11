// Registro das seções, NA ORDEM em que aparecem na página (depois do hero e do manifesto).
// As faixas "entre páginas" (bordado, luz) e os trilhos de aplicações (tela, redes, reuniao,
// espaco) são feitos por um molde só: src/sections/relevo e src/sections/aplicacoes.
import evolucao from './evolucao/index.js';
import { oceano, plataforma, metodo, arquetipo, publico, voz, arquitetura } from './estrategia/index.js';
import simbolo from './simbolo/index.js';
import { bordado, luz } from './relevo/index.js';
import logotipo from './logotipo/index.js';
import regras from './regras/index.js';
import cores from './cores/index.js';
import tipografia from './tipografia/index.js';
import elementos from './elementos/index.js';
import fotografia from './fotografia/index.js';
import visao from './visao/index.js';
import { tela, redes, reuniao, espaco } from './aplicacoes/index.js';
import rotina from './rotina/index.js';
import kit from './kit/index.js';
import fecho from './fecho/index.js';

export const SECTIONS = [
  oceano, evolucao, plataforma, metodo, arquetipo, publico, voz,
  simbolo, bordado, logotipo, regras, arquitetura,
  cores, tipografia,
  luz, elementos, fotografia,
  visao, tela, redes, reuniao, rotina, espaco,
  kit, fecho,
];
