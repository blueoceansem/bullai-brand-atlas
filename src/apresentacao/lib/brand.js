// Dados da marca Bullai. Fonte única dos números do manual:
// as seções leem daqui para que nenhum código ou valor seja redigitado.

export const HEX = { jade: '#26B99A', ink: '#141716', graf: '#252B29', off: '#F4F7F6' };

// `fg` = cor de texto que funciona sobre a cor.
export const COLORS = [
  { id: 'jade', name: 'Verde jade', role: 'Primária', hex: '#26B99A', rgb: [38, 185, 154], cmyk: [79, 0, 17, 27], fg: 'ink' },
  { id: 'ink', name: 'Preto suave', role: 'Primária', hex: '#141716', rgb: [20, 23, 22], cmyk: [13, 0, 4, 91], fg: 'off' },
  { id: 'graf', name: 'Grafite', role: 'Secundária', hex: '#252B29', rgb: [37, 43, 41], cmyk: [14, 0, 5, 83], fg: 'off' },
  { id: 'off', name: 'Branco suave', role: 'Secundária', hex: '#F4F7F6', rgb: [244, 247, 246], cmyk: [1, 0, 0, 3], fg: 'ink' },
];
export const color = (id) => COLORS.find((c) => c.id === id);

// Proporção recomendada de uso (soma 100).
export const PROPORTION = [
  { id: 'ink', pct: 60 },
  { id: 'graf', pct: 20 },
  { id: 'off', pct: 12 },
  { id: 'jade', pct: 8 },
];

// Contraste para texto (WCAG 2.2), calculado a partir dos HEX acima.
export const CONTRAST = [
  { fg: 'off', bg: 'ink', label: 'Branco suave sobre preto suave', ratio: '16,7:1', level: 'AAA' },
  { fg: 'jade', bg: 'ink', label: 'Verde jade sobre preto suave', ratio: '7,3:1', level: 'AAA' },
  { fg: 'ink', bg: 'jade', label: 'Preto suave sobre verde jade', ratio: '7,3:1', level: 'AAA' },
  { fg: 'off', bg: 'graf', label: 'Branco suave sobre grafite', ratio: '13,4:1', level: 'AAA' },
  { fg: 'jade', bg: 'graf', label: 'Verde jade sobre grafite', ratio: '5,8:1', level: 'AA' },
  { fg: 'jade', bg: 'off', label: 'Verde jade sobre branco suave', ratio: '2,3:1', level: 'Só grafismo' },
];

// Versões da assinatura horizontal.
export const LOGO_VERSIONS = [
  { id: 'principal', name: 'Principal', use: 'Fundos escuros. É a versão preferencial.', bg: 'ink', symbol: 'jade', word: 'off' },
  { id: 'positiva', name: 'Principal positiva', use: 'Fundos claros e documentos.', bg: 'off', symbol: 'jade', word: 'ink' },
  { id: 'mono-clara', name: 'Monocromática clara', use: 'Fotografias e fundos escuros.', bg: 'graf', symbol: 'off', word: 'off' },
  { id: 'mono-escura', name: 'Monocromática escura', use: 'Sobre o verde jade e fundos claros.', bg: 'jade', symbol: 'ink', word: 'ink' },
];

// Versões do ícone (quadrado arredondado, raio de 14,5% do lado).
export const ICON_VERSIONS = [
  { id: 'grafite', name: 'Grafite', bg: 'graf', fg: 'off' },
  { id: 'preto', name: 'Preto suave', bg: 'ink', fg: 'jade' },
  { id: 'jade', name: 'Verde jade', bg: 'jade', fg: 'graf' },
  { id: 'claro', name: 'Branco suave', bg: 'off', fg: 'graf' },
];
export const ICON_SCALE = [180, 120, 64, 32, 16];

// Tamanhos mínimos.
export const MIN_SIZES = [
  { id: 'logo', name: 'Logotipo principal', digital: '120 px de largura', print: '30 mm de largura', px: 120, axis: 'w' },
  { id: 'simbolo', name: 'Símbolo', digital: '24 px de altura', print: '8 mm de altura', px: 24, axis: 'h' },
  { id: 'icone', name: 'Ícone · favicon', digital: '16 × 16 px', print: '6 mm', px: 16, axis: 'w' },
];

// Usos incorretos (a ordem é a do manual).
export const MISUSES = [
  { id: 'distorcer', text: 'Não distorça as proporções' },
  { id: 'rotacionar', text: 'Não rotacione' },
  { id: 'cores', text: 'Não altere as cores' },
  { id: 'efeitos', text: 'Não aplique sombras, brilhos ou degradês' },
  { id: 'reorganizar', text: 'Não reorganize os elementos' },
  { id: 'contraste', text: 'Não aplique sobre fundos sem contraste' },
];

// Tipografia: Manrope (variável, 200 a 800).
export const FONT = { family: 'Manrope', css: "'Manrope Variable', 'Manrope', system-ui, sans-serif", min: 200, max: 800, url: 'https://fonts.google.com/specimen/Manrope' };
export const WEIGHTS = [
  { name: 'ExtraLight', value: 200 },
  { name: 'Light', value: 300 },
  { name: 'Regular', value: 400 },
  { name: 'Medium', value: 500 },
  { name: 'SemiBold', value: 600 },
  { name: 'Bold', value: 700 },
  { name: 'ExtraBold', value: 800 },
];
// Escala tipográfica: tamanho/entrelinha em px na referência 1920.
export const HIERARCHY = [
  { id: 'display', name: 'Display', spec: 'ExtraBold · 88/92 · −3%', weight: 800, size: 88, line: 92, tracking: -0.03, sample: 'Due diligence em minutos.' },
  { id: 'titulo', name: 'Título', spec: 'Bold · 48/56 · −2%', weight: 700, size: 48, line: 56, tracking: -0.02, sample: 'Suas certidões em até 15 minutos' },
  { id: 'subtitulo', name: 'Subtítulo', spec: 'SemiBold · 28/36', weight: 600, size: 28, line: 36, tracking: 0, sample: 'Para precatórios e RPVs, FIDCs, direitos creditórios e M&A' },
  { id: 'texto', name: 'Texto', spec: 'Regular · 20/32', weight: 400, size: 20, line: 32, tracking: 0, sample: 'Receba até 90% das suas certidões em até 15 minutos. Para operações com precatórios e RPVs, FIDCs, direitos creditórios, M&A e outras análises de due diligence.' },
  { id: 'rotulo', name: 'Rótulo', spec: 'SemiBold · 14 · +14% · caixa alta', weight: 600, size: 14, line: 20, tracking: 0.14, upper: true, sample: 'Due diligence · Precatórios' },
];

export const SITE = { url: 'bullai.com.br', tagline: 'Due diligence em minutos, não em dias.', version: 'Versão 2.0', year: '2026' };
