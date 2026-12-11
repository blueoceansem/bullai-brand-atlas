import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SYMBOL_PARTS, SYMBOL_W, SYMBOL_H } from './logo.js';

const JADE = '#26B99A';
const GRAF = '#252B29'; // ícone oficial "Verde jade": quadrado jade + símbolo grafite

function roundedSquare(size, radius) {
  const s = new THREE.Shape();
  const h = size / 2;
  const r = radius;
  s.moveTo(-h + r, -h);
  s.lineTo(h - r, -h);
  s.bezierCurveTo(h - r * 0.45, -h, h, -h + r * 0.45, h, -h + r);
  s.lineTo(h, h - r);
  s.bezierCurveTo(h, h - r * 0.45, h - r * 0.45, h, h - r, h);
  s.lineTo(-h + r, h);
  s.bezierCurveTo(-h + r * 0.45, h, -h, h - r * 0.45, -h, h - r);
  s.lineTo(-h, -h + r);
  s.bezierCurveTo(-h, -h + r * 0.45, -h + r * 0.45, -h, -h + r, -h);
  return s;
}

function haloTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(38,185,154,0.95)');
  grd.addColorStop(0.28, 'rgba(38,185,154,0.42)');
  grd.addColorStop(0.6, 'rgba(38,185,154,0.10)');
  grd.addColorStop(1, 'rgba(38,185,154,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Ícone 3D da Bullai num canvas fixo, controlado por um objeto de estado
 * (posição em fração da tela, tamanho em fração da altura, rotações).
 * O GSAP anima esse estado; o loop só lê e desenha.
 * O estado pode vir de fora: assim a página já anima os números antes de a cena
 * 3D existir (ela é montada depois do primeiro quadro, para a intro não esperar).
 */
export function createIcon(canvas, state = { vx: 0.5, vy: 0.5, size: 0, rx: 0, ry: 0, rz: 0, spin: 0, glow: 0.6, float: 1, parallax: 1 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  scene.add(root);

  // Base: quadrado com cantos de 14,5% do lado, como no manual.
  const SIZE = 2;
  const tileGeo = new THREE.ExtrudeGeometry(roundedSquare(SIZE, SIZE * 0.145), {
    depth: 0.2, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 10, curveSegments: 28,
  });
  tileGeo.center();
  tileGeo.computeBoundingBox();
  const tileMat = new THREE.MeshPhysicalMaterial({
    color: JADE, roughness: 0.4, metalness: 0, clearcoat: 0.85, clearcoatRoughness: 0.16,
    emissive: JADE, emissiveIntensity: 0.03,
  });
  body.add(new THREE.Mesh(tileGeo, tileMat));

  // Símbolo em relevo (vetores reais). O SVG é espelhado em Y antes da extrusão.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SYMBOL_W} ${SYMBOL_H}"><g transform="matrix(1 0 0 -1 0 ${SYMBOL_H})">${SYMBOL_PARTS.map((p) => `<path d="${p.d}"/>`).join('')}</g></svg>`;
  const parsed = new SVGLoader().parse(svg);
  const shapes = parsed.paths.flatMap((p) => p.toShapes(true));
  const symGeo = new THREE.ExtrudeGeometry(shapes, {
    depth: 30, bevelEnabled: true, bevelThickness: 7, bevelSize: 4, bevelSegments: 5, curveSegments: 12,
  });
  symGeo.center();
  const k = (SIZE * 0.7) / SYMBOL_H;
  symGeo.scale(k, k, k);
  symGeo.computeBoundingBox();
  const symMat = new THREE.MeshPhysicalMaterial({
    color: GRAF, roughness: 0.38, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.22,
  });
  const sym = new THREE.Mesh(symGeo, symMat);
  const symDepth = symGeo.boundingBox.max.z - symGeo.boundingBox.min.z;
  sym.position.z = tileGeo.boundingBox.max.z + symDepth / 2 - 0.012;
  body.add(sym);
  // O mesmo símbolo no verso: num giro completo o ícone nunca mostra uma face vazia.
  const symBack = sym.clone();
  symBack.rotation.y = Math.PI;
  symBack.position.z = -sym.position.z;
  body.add(symBack);

  // Halo de luz jade atrás do ícone.
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6,
  }));
  halo.scale.set(6.2, 6.2, 1);
  halo.position.z = -0.8;
  root.add(halo);

  const key = new THREE.DirectionalLight(0xffffff, 1.15);
  key.position.set(-3.5, 4.5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8ff3da, 1.0);
  rim.position.set(5, -2.5, -2);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffffff, 0.22);
  fill.position.set(4, 1, 5);
  scene.add(fill);

  let mx = 0, my = 0, tmx = 0, tmy = 0;
  const onMove = (e) => { tmx = e.clientX / window.innerWidth - 0.5; tmy = e.clientY / window.innerHeight - 0.5; };
  window.addEventListener('pointermove', onMove, { passive: true });

  // No celular, a barra do navegador sobe e desce durante a rolagem e cada vez dispara um
  // resize. O palco mede 100vh, que não muda com a barra: sem esta checagem, o WebGL
  // recriava o quadro inteiro (e piscava) a cada vez.
  let lastW = 0;
  let lastH = 0;
  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (w === lastW && h === lastH) return;
    lastW = w;
    lastH = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const viewH = () => 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;

  let cleared = false;
  function render(ms) {
    const t = ms / 1000;
    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;
    // Fora de cena: limpa uma vez e não desenha mais nada até o ícone voltar.
    if (state.size <= 0.002) {
      if (!cleared) { root.visible = false; renderer.render(scene, camera); cleared = true; }
      return;
    }
    cleared = false;
    const h = viewH();
    const w = h * camera.aspect;
    const s = Math.max(0.0001, (state.size * h) / SIZE);
    root.visible = state.size > 0.002;
    root.position.set(
      (state.vx - 0.5) * w,
      (0.5 - state.vy) * h + Math.sin(t * 1.05) * 0.05 * s * state.float,
      0,
    );
    root.scale.setScalar(s);
    body.rotation.set(
      state.rx + my * 0.32 * state.parallax + Math.sin(t * 0.55) * 0.035 * state.float,
      state.ry + state.spin + mx * 0.5 * state.parallax,
      state.rz + Math.sin(t * 0.75) * 0.02 * state.float,
    );
    halo.material.opacity = state.glow;
    renderer.render(scene, camera);
  }
  // Compila os materiais já (a página chama isto com a tela de abertura parada), para
  // o primeiro quadro em que o ícone aparece não engasgar.
  root.visible = true;
  renderer.compile(scene, camera);
  root.visible = false;

  renderer.setAnimationLoop(render);

  return { state, renderer, resize };
}
