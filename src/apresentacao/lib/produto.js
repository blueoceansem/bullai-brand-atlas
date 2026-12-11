// Conteúdo das telas de produto (aplicações SaaS): plataforma, dossiê em PDF, e-mail
// e notificação no celular. Fonte única para o site E para o Figma: quem desenhar
// essas telas em qualquer lugar lê daqui, para as duas versões dizerem a mesma coisa.
//
// TELAS ILUSTRATIVAS. Empresa, CNPJ, pessoa, horários e números são fictícios.
// - O CNPJ tem dígitos verificadores inválidos de propósito (o válido terminaria em 95):
//   assim ele não pertence a nenhuma empresa de verdade.
// - Os tipos de certidão e os órgãos são reais (é o que um dossiê de due diligence consulta).
// - Quando a Bullai mandar telas reais da plataforma, elas substituem estas.

export const AVISO = 'Telas ilustrativas · dados fictícios';

// Quem está usando a plataforma na cena.
export const WORKSPACE = {
  empresa: 'Securitizadora Exemplo',
  usuario: { nome: 'Ana Ribeiro', cargo: 'Analista de crédito', iniciais: 'AR' },
};

// Menu lateral da plataforma.
export const MENU = [
  { id: 'painel', label: 'Painel' },
  { id: 'dossies', label: 'Dossiês', ativo: true },
  { id: 'certidoes', label: 'Certidões' },
  { id: 'monitoramento', label: 'Monitoramento' },
  { id: 'relatorios', label: 'Relatórios' },
];
export const MENU_RODAPE = [
  { id: 'configuracoes', label: 'Configurações' },
  { id: 'ajuda', label: 'Ajuda' },
];

export const BUSCA = 'Buscar por CNPJ, CPF ou razão social';
export const ACAO_PRIMARIA = 'Novo dossiê';

// Números do topo do painel (do mês, da conta fictícia).
export const KPIS = [
  { label: 'Certidões no mês', valor: '4.812' },
  { label: 'Dossiês concluídos', valor: '128' },
  { label: 'Tempo médio por dossiê', valor: '14 min' },
  { label: 'Portais consultados', valor: '1.300' },
];

// O dossiê que aparece sendo montado.
export const DOSSIE = {
  numero: '2481',
  empresa: 'Empresa Exemplo S.A.',
  cnpj: '12.345.678/0001-00',
  data: '24/11/2026',
  dataExtenso: 'terça-feira, 24 de novembro',
  inicio: '13:51',
  fim: '14:05',
  duracao: '14 min',
  // relógio da cena: de 00:00 até 14:05 (min:seg) enquanto as certidões ficam prontas
  cronometroFinal: '14:05',
};

// Estados de uma certidão. `tom` diz como pintar:
//   neutro     texto apagado, sem destaque
//   andamento  indicador girando, texto normal
//   ok         verde jade (o único verde da tela: "pronto")
//   alerta     a paleta da marca não tem cor de alerta: usar o vermelho de erro do site
//              (#FF5A5F) só no selo, com texto preto suave por cima (5,9:1)
export const STATUS = {
  fila: { label: 'Na fila', tom: 'neutro' },
  andamento: { label: 'Em andamento', tom: 'andamento' },
  emitida: { label: 'Emitida', tom: 'ok' },
  apontamento: { label: 'Com apontamento', tom: 'alerta' },
};

// As 10 certidões do dossiê, na ordem da lista. `ordem` = em que sequência ficam
// prontas na animação (1 primeiro). `final` = estado no fim. `prazo` = quanto levou.
export const CERTIDOES = [
  { nome: 'CND Federal', orgao: 'Receita Federal e PGFN', ordem: 2, final: 'emitida', prazo: '2 min' },
  { nome: 'CNDT', orgao: 'Tribunal Superior do Trabalho', ordem: 1, final: 'emitida', prazo: '1 min' },
  { nome: 'Regularidade do FGTS', orgao: 'Caixa', ordem: 3, final: 'emitida', prazo: '2 min' },
  { nome: 'Débitos estaduais', orgao: 'SEFAZ-SP', ordem: 5, final: 'emitida', prazo: '4 min' },
  { nome: 'Tributos municipais', orgao: 'Prefeitura de São Paulo', ordem: 7, final: 'emitida', prazo: '7 min' },
  { nome: 'Falência e recuperação judicial', orgao: 'TJ-SP', ordem: 4, final: 'emitida', prazo: '3 min' },
  { nome: 'Ações cíveis e criminais', orgao: 'TRF 3ª Região', ordem: 8, final: 'emitida', prazo: '9 min' },
  { nome: 'Ações trabalhistas', orgao: 'TRT 2ª Região', ordem: 6, final: 'emitida', prazo: '5 min' },
  { nome: 'Débitos ambientais', orgao: 'IBAMA', ordem: 9, final: 'emitida', prazo: '11 min' },
  { nome: 'Protestos', orgao: 'Cartórios de protesto', ordem: 10, final: 'apontamento', prazo: '14 min', detalhe: '1 apontamento' },
];

// Resumo do dossiê pronto (usado no PDF, no e-mail e na notificação).
export const RESUMO = {
  total: 10,
  semPendencia: 9,
  comApontamento: 1,
  frase: '10 certidões em 14 min. 1 apontamento para revisar.',
};

export const PDF = {
  titulo: 'Dossiê de due diligence',
  subtitulo: 'Relatório de certidões',
  emitidoEm: '24/11/2026, 14:05',
  solicitante: 'Ana Ribeiro · Securitizadora Exemplo',
  resumo: [
    { valor: '10', label: 'certidões consultadas' },
    { valor: '9', label: 'sem pendências' },
    { valor: '1', label: 'com apontamento' },
  ],
  aviso: 'Documento gerado pela Bullai. Confira a autenticidade de cada certidão no portal do órgão emissor.',
  codigo: 'Código de verificação BLL-2481-7Q4M',
  paginas: 'Página 1 de 12',
};

export const EMAIL = {
  remetenteNome: 'Bullai',
  remetenteEndereco: 'dossies@bullai.com.br', // domínio a confirmar com a Bullai
  para: 'ana.ribeiro@securitizadoraexemplo.com.br',
  assunto: 'Seu dossiê está pronto: Empresa Exemplo S.A.',
  preheader: '10 certidões em 14 min. 1 apontamento para revisar.',
  titulo: 'Dossiê concluído em 14 min',
  texto: 'O dossiê de Empresa Exemplo S.A. está pronto: 9 certidões sem pendências e 1 apontamento em protestos para você revisar.',
  botao: 'Abrir dossiê',
  rodape: 'Você recebeu este e-mail porque pediu um dossiê na Bullai.',
};

export const NOTIFICACAO = {
  app: 'Bullai',
  quando: 'agora',
  titulo: 'Dossiê concluído',
  texto: 'Empresa Exemplo S.A.: 10 certidões em 14 min. 1 apontamento para revisar.',
  horaTela: '14:05',
  dataTela: 'terça-feira, 24 de novembro',
};
