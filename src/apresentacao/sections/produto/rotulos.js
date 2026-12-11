// Rótulos de interface que as telas de produto precisam e que NÃO estão em src/lib/produto.js
// (nomes de coluna, palavras de ligação, o selo "Concluído", textos para leitor de tela).
// Ficam aqui porque esta seção não edita src/lib. O lugar certo deles é o produto.js, para o
// Figma ler da mesma fonte: quando forem para lá, basta trocar o import em mockups.js.
//
// O conteúdo de verdade (empresa, CNPJ, certidões, números, frases) vem sempre do produto.js.

export const ROTULOS = {
  app: {
    dossie: 'Dossiê', //                     "Dossiê 2481 · 24/11/2026"
    cnpj: 'CNPJ', //                         "CNPJ 12.345.678/0001-00"
    certidoes: 'Certidões', //               rótulo do contador "6 de 10"
    de: 'de', //                             "6 de 10"
    tempo: 'Tempo', //                       rótulo do cronômetro
    inicio: 'Início', //                     "Início 13:51" no rodapé, enquanto o dossiê anda
    concluido: 'Concluído', //               selo do dossiê em t = 1
    baixarPdf: 'Baixar PDF', //              ação que acende quando o dossiê termina
    colunas: { nome: 'Certidão', orgao: 'Órgão', tempo: 'Tempo', status: 'Status' },
  },
  pdf: {
    emitidoEm: 'Emitido em',
    solicitante: 'Solicitante',
    secao: 'Certidões por órgão',
    apontamentos: 'Apontamentos',
    colunas: { orgao: 'Órgão', nome: 'Certidão', tempo: 'Tempo', situacao: 'Situação' },
  },
  email: { para: 'para' },
  // Descrição de cada tela para leitor de tela (as telas são ilustração: role="img").
  a11y: {
    app: 'Plataforma',
    pdf: 'Dossiê em PDF',
    email: 'E-mail',
    phone: 'Notificação no celular',
  },
};
