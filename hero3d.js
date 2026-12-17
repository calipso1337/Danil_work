import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const story = document.getElementById('story');
const canvas = document.getElementById('gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { renderer = null; }

if (renderer && story) start();

function start() {
  story.classList.add('live');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

  // ---------- свет ----------
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 6, 5); scene.add(key);
  const rimPink = new THREE.PointLight(0xff3ea5, 40, 18); rimPink.position.set(-4.5, 3, -3); scene.add(rimPink);
  const rimViolet = new THREE.PointLight(0x8a3dff, 45, 18); rimViolet.position.set(4.5, 2.5, -2.5); scene.add(rimViolet);
  const fill = new THREE.PointLight(0x38c8ff, 10, 14); fill.position.set(0, -2, 5); scene.add(fill);

  // ---------- текстуры ----------
  const tex = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); draw(g, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.redraw = () => { g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; };
    return t;
  };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

  const screenTex = tex(1280, 800, (g, W, H) => {
    let gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#0b060c'); gr.addColorStop(1, '#2a0f2a');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    gr = g.createRadialGradient(W * .85, H * .1, 10, W * .85, H * .1, 520); gr.addColorStop(0, 'rgba(194,91,255,.45)'); gr.addColorStop(1, 'rgba(194,91,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // шапка
    gr = g.createLinearGradient(60, 40, 110, 90); gr.addColorStop(0, '#c25bff'); gr.addColorStop(1, '#ff3ea5');
    g.fillStyle = gr; rr(g, 60, 40, 52, 52, 14); g.fill();
    g.fillStyle = '#fff'; g.font = '600 30px Unbounded, Inter, sans-serif'; g.fillText('Danil', 128, 78);
    g.fillStyle = '#e9a3ff'; g.fillText('.dev', 128 + g.measureText('Danil').width, 78);
    g.font = '500 22px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.65)';
    ['Главная', 'Услуги', 'Цены', 'Заказать'].forEach((s, i) => g.fillText(s, 720 + i * 128, 74));
    g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, 124, W, 2);
    // заголовок
    g.fillStyle = '#fff'; g.font = '600 64px Unbounded, Inter, sans-serif';
    g.fillText('Сайты, боты', 60, 250); g.fillText('и курсовые', 60, 330);
    g.font = '400 24px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.6)';
    g.fillText('Беру задачу целиком: от идеи до запуска.', 60, 390);
    // стеклянные кнопки
    gr = g.createLinearGradient(60, 430, 330, 500); gr.addColorStop(0, 'rgba(194,91,255,.95)'); gr.addColorStop(1, 'rgba(255,62,165,.8)');
    g.fillStyle = gr; rr(g, 60, 430, 270, 72, 20); g.fill();
    g.fillStyle = 'rgba(255,255,255,.25)'; rr(g, 64, 434, 262, 30, 16); g.fill();
    g.fillStyle = '#fff'; g.font = '600 24px Inter, sans-serif'; g.fillText('Написать', 140, 476);
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.fillStyle = 'rgba(255,255,255,.08)';
    rr(g, 350, 430, 230, 72, 20); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.fillText('Подробнее', 400, 476);
    // карточки услуг
    [['#c25bff', 'Сайты'], ['#38c8ff', 'Боты'], ['#ff9a3d', 'Курсовые'], ['#ff3ea5', 'Слайды']].forEach(([c, s], i) => {
      const x = 700 + (i % 2) * 270, y = 180 + Math.floor(i / 2) * 200;
      g.fillStyle = 'rgba(255,255,255,.06)'; g.strokeStyle = 'rgba(255,255,255,.14)'; rr(g, x, y, 250, 180, 22); g.fill(); g.stroke();
      const q = g.createLinearGradient(x + 24, y + 24, x + 84, y + 84); q.addColorStop(0, c); q.addColorStop(1, 'rgba(255,255,255,.25)');
      g.fillStyle = q; rr(g, x + 24, y + 24, 60, 60, 16); g.fill();
      g.fillStyle = '#fff'; g.font = '600 26px Unbounded, Inter, sans-serif'; g.fillText(s, x + 24, y + 128);
      g.fillStyle = 'rgba(255,255,255,.35)'; rr(g, x + 24, y + 146, 150, 10, 5); g.fill();
    });
    // нижняя строка
    ['15 000 ₽', '3 000 ₽', '1 500 ₽', '500 ₽'].forEach((s, i) => {
      g.fillStyle = 'rgba(255,255,255,.05)'; rr(g, 60 + i * 290, 620, 270, 120, 18); g.fill();
      g.fillStyle = '#e9a3ff'; g.font = '600 34px Unbounded, Inter, sans-serif'; g.fillText(s, 84 + i * 290, 690);
      g.fillStyle = 'rgba(255,255,255,.4)'; rr(g, 84 + i * 290, 708, 120, 8, 4); g.fill();
    });
  });
  if (document.fonts) document.fonts.ready.then(() => screenTex.redraw());

  const grillTex = tex(64, 512, (g, W, H) => {
    g.fillStyle = '#000';
    for (let y = 8; y < H; y += 12) for (let x = 8; x < W; x += 12) { g.beginPath(); g.arc(x + ((y / 12) % 2) * 6, y, 2.6, 0, 7); g.fill(); }
  });

  const icon = (kind, color) => tex(256, 256, (g) => {
    g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 14; g.lineCap = 'round'; g.lineJoin = 'round';
    g.shadowColor = color; g.shadowBlur = 24;
    if (kind === 'web') {
      rr(g, 40, 56, 176, 144, 22); g.stroke();
      g.beginPath(); g.moveTo(40, 96); g.lineTo(216, 96); g.stroke();
      g.lineWidth = 12; g.beginPath(); g.moveTo(104, 128); g.lineTo(84, 148); g.lineTo(104, 168);
      g.moveTo(152, 128); g.lineTo(172, 148); g.lineTo(152, 168); g.moveTo(136, 122); g.lineTo(120, 174); g.stroke();
    } else if (kind === 'bot') {
      g.beginPath(); g.moveTo(214, 52); g.lineTo(40, 124); g.lineTo(104, 146); g.lineTo(124, 206); g.lineTo(150, 164); g.lineTo(196, 200); g.closePath(); g.stroke();
      g.beginPath(); g.moveTo(104, 146); g.lineTo(196, 80); g.stroke();
    } else if (kind === 'pres') {
      rr(g, 34, 44, 188, 128, 16); g.stroke();
      g.beginPath(); g.moveTo(128, 172); g.lineTo(128, 204); g.moveTo(90, 222); g.lineTo(128, 204); g.lineTo(166, 222); g.stroke();
      g.lineWidth = 16; g.beginPath(); g.moveTo(80, 146); g.lineTo(80, 124); g.moveTo(116, 146); g.lineTo(116, 92); g.moveTo(152, 146); g.lineTo(152, 108); g.moveTo(186, 146); g.lineTo(186, 80); g.stroke();
    } else {
      g.beginPath(); g.moveTo(128, 56); g.lineTo(228, 104); g.lineTo(128, 152); g.lineTo(28, 104); g.closePath(); g.stroke();
      g.beginPath(); g.moveTo(68, 124); g.lineTo(68, 172); g.quadraticCurveTo(128, 214, 188, 172); g.lineTo(188, 124); g.stroke();
      g.beginPath(); g.moveTo(228, 104); g.lineTo(228, 168); g.stroke();
    }
  });

  const logoTex = tex(256, 256, (g) => {
    g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 18; g.lineCap = 'round'; g.lineJoin = 'round';
    g.shadowColor = '#e9a3ff'; g.shadowBlur = 30;
    g.beginPath(); g.moveTo(96, 80); g.lineTo(48, 128); g.lineTo(96, 176); g.stroke();
    g.beginPath(); g.moveTo(120, 126); g.lineTo(212, 84); g.lineTo(184, 184); g.lineTo(154, 158); g.lineTo(136, 180); g.lineTo(134, 148); g.closePath(); g.fill();
  });

  // ---------- материалы ----------
  const alu = new THREE.MeshPhysicalMaterial({ color: 0x3d3944, metalness: 0.92, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.35 });
  const aluDark = new THREE.MeshPhysicalMaterial({ color: 0x24212a, metalness: 0.9, roughness: 0.4 });
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x131117, roughness: 0.5, metalness: 0.15 });
  const keyTop = new THREE.MeshStandardMaterial({ color: 0x1b1820, roughness: 0.35, metalness: 0.1 });
      const bezelMat = new THREE.MeshPhysicalMaterial({ color: 0x040405, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 });
  const padMat = new THREE.MeshPhysicalMaterial({ color: 0x34303b, roughness: 0.22, metalness: 0.7, clearcoat: 0.9, clearcoatRoughness: 0.1 });
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0b0a0c, roughness: 0.95 });
  const portMat = new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.6 });
  const grillMat = new THREE.MeshBasicMaterial({ map: grillTex, transparent: true, opacity: 0.85 });
  const logoMat = new THREE.MeshBasicMaterial({ map: logoTex, transparent: true, toneMapped: false, color: 0xf2c6ff });

  // ---------- ноутбук ----------
  const lap = new THREE.Group(); scene.add(lap);
  const parts = []; // {obj, home:{p,r}, off:{p,r}}
  const add = (obj, parent, off, rot) => {
    parent.add(obj);
    parts.push({ obj, hp: obj.position.clone(), hr: obj.rotation.clone(), op: new THREE.Vector3(...off), or: new THREE.Vector3(...(rot || [0, 0, 0])) });
    return obj;
  };
  const W = 3.2, D = 2.2, T = 0.12;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // ---- корпус: верхняя панель и нижняя крышка ----
  const top = new THREE.Mesh(new RoundedBoxGeometry(W, 0.075, D, 6, 0.035), alu); top.position.y = T - 0.0375;
  add(top, lap, [0, 0.32, -0.65]);
  const bottom = new THREE.Mesh(new RoundedBoxGeometry(W, 0.05, D, 6, 0.024), alu); bottom.position.y = 0.025;
  add(bottom, lap, [0, -0.95, 0.35]);
  // винты нижней крышки
  const screwGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.012, 16), screwMat = new THREE.MeshStandardMaterial({ color: 0x7a7584, metalness: 1, roughness: 0.35 });
  for (const [x, z] of [[-1.5, -1], [-0.5, -1], [0.5, -1], [1.5, -1], [-1.5, 1], [-0.5, 1], [0.5, 1], [1.5, 1], [-1.5, 0], [1.5, 0]]) {
    const sc = new THREE.Mesh(screwGeo, screwMat); sc.position.set(x, 0.052, z); add(sc, lap, [0, -0.95, 0.35]);
  }
  // выемка под палец
  const notch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 40, 1, false, 0, Math.PI), aluDark);
  notch.rotation.y = Math.PI / 2; notch.position.set(0, T - 0.012, D / 2 + 0.01); notch.scale.set(1, 1, 0.25);
  add(notch, lap, [0, 0.32, -0.65]);
  // ножки
  for (const [x, z] of [[-1.35, -0.85], [1.35, -0.85], [-1.35, 0.85], [1.35, 0.85]]) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.025, 24), rubber); f.position.set(x, -0.008, z);
    add(f, lap, [0, -1.25, 0.35]);
  }
  // порты
  for (const [z, w] of [[-0.55, 0.16], [-0.3, 0.16], [0.1, 0.08]]) {
    const pt = new THREE.Mesh(new RoundedBoxGeometry(0.02, 0.035, w, 2, 0.008), portMat); pt.position.set(-W / 2 - 0.002, 0.07, z);
    add(pt, lap, [-0.35, 0.32, -0.65]);
  }
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.04), new THREE.MeshBasicMaterial({ color: 0xe9a3ff, toneMapped: false }));
  led.position.set(W / 2 + 0.002, 0.07, 0.4); add(led, lap, [0.35, 0.32, -0.65]);

  // ---- начинка (видна только при разборе) ----
  const IN = [0, -0.3, 0.75];
  const pcbTex = tex(1024, 420, (g, w, h) => {
    g.fillStyle = '#0d2219'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(214,170,90,.55)'; g.lineWidth = 3;
    for (let i = 0; i < 70; i++) {
      let x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { if (k % 2) y += (Math.random() - .5) * 160; else x += (Math.random() - .5) * 260; g.lineTo(x, y); }
      g.stroke(); g.fillStyle = 'rgba(230,190,110,.8)'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,.75)'; g.font = '600 26px monospace'; g.fillText('DANIL.DEV  MB-01  REV 2.6', 40, h - 30);
    for (let i = 0; i < 26; i++) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.strokeRect(40 + (i % 13) * 74, 40 + Math.floor(i / 13) * 40, 40, 18); }
  });
  const pcbMat = new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.55, metalness: 0.2 });
  const chipMat = new THREE.MeshStandardMaterial({ color: 0x111014, roughness: 0.4, metalness: 0.3 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9b6c2, roughness: 0.25, metalness: 1 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xc8794a, roughness: 0.28, metalness: 1 });
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.014, 0.64), pcbMat); pcb.position.set(0.6, 0.058, -0.6); add(pcb, lap, IN);
  const cpu = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.022, 0.26, 2, 0.006), steel); cpu.position.set(0.42, 0.075, -0.6); add(cpu, lap, IN);
  const gpu = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.02, 0.2, 2, 0.006), steel); gpu.position.set(0.78, 0.074, -0.66); add(gpu, lap, IN);
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, 0.07), chipMat); c.position.set(1.05 + (i % 2) * 0.13, 0.07, -0.82 + Math.floor(i / 2) * 0.1); add(c, lap, IN); }
  for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.012, 0.035), chipMat); c.position.set(0.2 + Math.random() * 1.1, 0.07, -0.86 + Math.random() * 0.12); add(c, lap, IN); }
  const ssd = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.01, 0.13), pcbMat); ssd.position.set(1.0, 0.07, -0.38); add(ssd, lap, IN);
  for (let i = 0; i < 2; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.01, 0.09), chipMat); c.position.set(0.88 + i * 0.2, 0.078, -0.38); add(c, lap, IN); }
  // тепловая трубка от процессора к вентилятору
  const pipe = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.42, 0.09, -0.6), V3(0.15, 0.09, -0.72), V3(-0.25, 0.09, -0.72), V3(-0.62, 0.09, -0.88)]), 40, 0.02, 12), copper);
  add(pipe, lap, IN);
  // вентилятор
  const fan = new THREE.Group(); fan.position.set(-0.55, 0.075, -0.58);
  fan.add(new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.04, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x1a181e, roughness: 0.5, side: THREE.DoubleSide })));
  fan.add(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.042, 32), new THREE.MeshStandardMaterial({ color: 0x2a2730, roughness: 0.3, metalness: 0.4 })));
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x3a3542, roughness: 0.4, metalness: 0.2 });
  const rotor = new THREE.Group(); fan.add(rotor);
  for (let i = 0; i < 13; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.004, 0.055), bladeMat); bl.position.set(Math.cos(i / 13 * 6.283) * 0.165, 0, Math.sin(i / 13 * 6.283) * 0.165); bl.rotation.set(0.35, -i / 13 * 6.283, 0); rotor.add(bl); }
  add(fan, lap, IN);
  // радиатор
  for (let i = 0; i < 16; i++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.035, 0.16), copper); fin.position.set(-0.85 + i * 0.03, 0.075, -0.95); add(fin, lap, IN); }
  // аккумулятор
  const batTex = tex(512, 256, (g, w, h) => {
    g.fillStyle = '#1b1920'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.7)'; g.font = '600 34px Inter, sans-serif'; g.fillText('Li-ion  11.4 V', 34, 70);
    g.font = '400 24px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.45)'; g.fillText('4500 mAh · 52 Wh', 34, 112);
    g.fillStyle = '#c25bff'; g.fillRect(34, 150, 120, 10);
  });
  const batMat = new THREE.MeshStandardMaterial({ map: batTex, roughness: 0.6 });
  for (const x of [-0.82, 0, 0.82]) { const c = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.04, 0.56, 2, 0.012), batMat); c.position.set(x, 0.072, 0.42); add(c, lap, IN); }
  const flex = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.003, 0.55), new THREE.MeshStandardMaterial({ color: 0xd08a2a, roughness: 0.45, metalness: 0.3 }));
  flex.position.set(0.3, 0.066, -0.05); add(flex, lap, IN);
  // динамики-модули
  for (const sx of [-1, 1]) { const sp = new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.04, 0.95, 2, 0.015), chipMat); sp.position.set(sx * 1.43, 0.07, -0.3); add(sp, lap, [sx * 0.15, -0.3, 0.75]); }

  // ---- клавиатура ----
  const kz = -0.3, kw = 2.66;
  const rows = [
    { h: 0.105, k: Array(14).fill(1) },
    { h: 0.165, k: [...Array(13).fill(1), 1.5] },
    { h: 0.165, k: [1.5, ...Array(13).fill(1)] },
    { h: 0.165, k: [1.75, ...Array(11).fill(1), 1.75] },
    { h: 0.165, k: [2.25, ...Array(10).fill(1), 2.25] },
    { h: 0.165, k: [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1] },
  ];
  const labels = [
    ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', '⏻'],
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '⌫'],
    ['⇥', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['⇪', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", '↵'],
    ['⇧', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', '⇧'],
    ['fn', '⌃', '⌥', '⌘', '', '⌘', '⌥', '◀', '▲', '▶'],
  ];
  const ru = { '`': 'Ё', Q: 'Й', W: 'Ц', E: 'У', R: 'К', T: 'Е', Y: 'Н', U: 'Г', I: 'Ш', O: 'Щ', P: 'З', '[': 'Х', ']': 'Ъ', A: 'Ф', S: 'Ы', D: 'В', F: 'А', G: 'П', H: 'Р', J: 'О', K: 'Л', L: 'Д', ';': 'Ж', "'": 'Э', Z: 'Я', X: 'Ч', C: 'С', V: 'М', B: 'И', N: 'Т', M: 'Ь', ',': 'Б', '.': 'Ю' };
  const AC = 16, AR = 6, CS = 96;
  const atlas = tex(AC * CS, AR * CS, (g) => {
    g.textBaseline = 'middle';
    labels.forEach((row, r) => row.forEach((t, c) => {
      const x = c * CS, y = r * CS;
      g.shadowColor = '#c25bff'; g.shadowBlur = 10; g.fillStyle = '#f1e6ff';
      g.font = (t.length > 2 ? '600 22px' : '600 30px') + ' Inter, sans-serif';
      g.fillText(t, x + 16, y + 30);
      if (ru[t]) { g.fillStyle = '#d79bff'; g.font = '600 24px Inter, sans-serif'; g.fillText(ru[t], x + 54, y + 68); }
    }));
  });
  if (document.fonts) document.fonts.ready.then(() => atlas.redraw());
  // пластина клавиатуры с прорезями
  const plateTex = tex(1024, 420, (g, w, h) => {
    g.fillStyle = '#1d1a22'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#060508';
    let yy = 12; rows.forEach(row => {
      const tot = row.k.reduce((a, b) => a + b, 0); let xx = 10; const rh = row.h / 1.06 * (h - 24);
      row.k.forEach(u => { const ww = u / tot * (w - 20); g.fillRect(xx + 4, yy + 4, ww - 8, rh - 8); xx += ww; }); yy += rh + 4;
    });
  });
  const plate = new THREE.Mesh(new RoundedBoxGeometry(kw + 0.08, 0.012, 1.14, 2, 0.004), new THREE.MeshStandardMaterial({ map: plateTex, metalness: 0.75, roughness: 0.35 }));
  plate.position.set(0, T - 0.002, kz); add(plate, lap, [0, 0.52, -0.65]);
  // плёнка подсветки со светодиодами
  const ledTex = tex(1024, 420, (g, w, h) => {
    g.fillStyle = 'rgba(120,40,200,.25)'; g.fillRect(0, 0, w, h);
    for (let y = 20; y < h; y += 70) for (let x = 24; x < w; x += 72) {
      const gr = g.createRadialGradient(x, y, 0, x, y, 26); gr.addColorStop(0, 'rgba(255,230,255,1)'); gr.addColorStop(0.25, 'rgba(210,120,255,.9)'); gr.addColorStop(1, 'rgba(194,91,255,0)');
      g.fillStyle = gr; g.fillRect(x - 26, y - 26, 52, 52);
    }
    g.strokeStyle = 'rgba(255,200,255,.35)'; g.lineWidth = 2; for (let y = 20; y < h; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(kw, 1.08), new THREE.MeshBasicMaterial({ map: ledTex, transparent: true, opacity: 0.9, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.rotation.x = -Math.PI / 2; glow.position.set(0, T + 0.004, kz); add(glow, lap, [0, 0.66, -0.65]);

  const gap = 0.024, unit = (kw - gap * 13) / 14.5;
  const geoCache = {};
  const keyGeo = (w, h) => geoCache[w + 'x' + h] ||= new RoundedBoxGeometry(w, 0.032, h, 3, 0.012);
  let rz = kz - 0.53;
  rows.forEach((row, ri) => {
    const total = row.k.reduce((a, b) => a + b, 0);
    const scale = (kw - gap * (row.k.length - 1)) / (total * unit);
    let x = -kw / 2;
    row.k.forEach((u, ci) => {
      const w = u * unit * scale;
      const key = new THREE.Mesh(keyGeo(+w.toFixed(3), row.h), ri === 0 ? keyMat : keyTop);
      key.position.set(x + w / 2, T + 0.018, rz + row.h / 2);
      const t = labels[ri][ci];
      if (t) {
        const lt = atlas.clone(); lt.repeat.set(1 / AC, 1 / AR); lt.offset.set(ci / AC, 1 - (ri + 1) / AR);
        const sz = Math.min(w, row.h) * 0.94;
        const lab = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), new THREE.MeshBasicMaterial({ map: lt, transparent: true, toneMapped: false, depthWrite: false }));
        lab.rotation.x = -Math.PI / 2; lab.position.set(-(w - sz) / 2, 0.0165, 0); key.add(lab);
      }
      const r = Math.random();
      add(key, lap, [0, 0.82 + r * 0.45 + Math.abs(x) * 0.06, -0.65 + 0.05 * (r - 0.5)], [(r - 0.5) * 0.45, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.45]);
      x += w + gap;
    });
    rz += row.h + gap;
  });
  // тачпад
  const pad = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.012, 0.74, 4, 0.006), padMat); pad.position.set(0, T + 0.001, 0.64);
  add(pad, lap, [0, 0.5, -0.62], [0.12, 0, 0]);
  // решётки динамиков
  for (const s of [-1, 1]) {
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 1.06), grillMat); gr.rotation.x = -Math.PI / 2; gr.position.set(s * 1.47, T + 0.002, kz);
    add(gr, lap, [s * 0.3, 0.42, -0.65]);
  }
  // петля
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.5, 32), aluDark); hinge.rotation.z = Math.PI / 2; hinge.position.set(0, T + 0.01, -D / 2 + 0.02);
  add(hinge, lap, [0, 0.75, -1.0]);
  // крышка
  const lid = new THREE.Group(); lid.position.set(0, T + 0.01, -D / 2 + 0.03); lid.rotation.x = -0.26;
  add(lid, lap, [0, 1.5, -1.35], [-0.12, 0, 0]);
  const LH = 2.14;
  const shell = new THREE.Mesh(new RoundedBoxGeometry(W, LH, 0.07, 6, 0.032), alu); shell.position.set(0, LH / 2, -0.035);
  add(shell, lid, [0, 0, -0.25]);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), logoMat); logo.rotation.y = Math.PI; logo.position.set(0, LH / 2, -0.072);
  add(logo, lid, [0, 0, -0.55]);
  const bezel = new THREE.Mesh(new RoundedBoxGeometry(W - 0.06, LH - 0.06, 0.01, 4, 0.004), bezelMat); bezel.position.set(0, LH / 2, 0.004);
  add(bezel, lid, [0, 0, 0.35]);
  const cam = new THREE.Mesh(new THREE.CircleGeometry(0.018, 20), new THREE.MeshBasicMaterial({ color: 0x1d2a3a })); cam.position.set(0, LH - 0.06, 0.0105);
  add(cam, lid, [0, 0, 0.35]);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.98, 1.86), screenMat); screen.position.set(0, LH / 2 + 0.03, 0.0102);
  add(screen, lid, [0, 0.12, 0.85]);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.98, 1.86), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.06, roughness: 0.02, metalness: 0, clearcoat: 1 }));
  glass.position.set(0, LH / 2 + 0.03, 0.012); add(glass, lid, [0, 0.12, 1.15]);

  // ---------- стеклянные иконки услуг ----------
  const tints = [0xc25bff, 0x38c8ff, 0xff9a3d, 0xff3ea5];
  const kinds = ['web', 'bot', 'doc', 'pres'];
  const tileGeo = new RoundedBoxGeometry(0.95, 0.95, 0.26, 8, 0.14);
  const tiles = kinds.map((k, i) => {
    const g = new THREE.Group();
    const m = new THREE.MeshPhysicalMaterial({
      color: tints[i], metalness: 0, roughness: 0.12, transmission: 0.9, thickness: 0.6, ior: 1.45,
      clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.5, iridescenceIOR: 1.3,
      emissive: tints[i], emissiveIntensity: 0.28, attenuationColor: tints[i], attenuationDistance: 0.8, transparent: true, opacity: 0.96
    });
    const body = new THREE.Mesh(tileGeo, m); g.add(body);
    const ic = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: icon(k, '#' + tints[i].toString(16).padStart(6, '0')), transparent: true, toneMapped: false, depthWrite: false }));
    ic.position.z = 0.132; ic.renderOrder = 2; g.add(ic);
    const halo = new THREE.PointLight(tints[i], 3, 2.5); halo.position.z = 0.4; g.add(halo);
    scene.add(g);
    return g;
  });

  // ---------- раскладки ----------
  const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
  function layout(aspect) {
    if (aspect < 0.8) return {
      dist: 15.5, look: V(0, 0.6, 0),
      H: { lp: V(0, -2.35, 0), lry: -0.5, ls: 0.82, t: [V(-1.55, -0.15, 0.6), V(1.6, 0.1, 0.4), V(1.5, -3.6, 0.9), V(-1.5, -3.5, 0.9)] },
      E: { lp: V(0, -0.05, 0), lry: -0.3, ls: 0.5, t: [V(-1.55, 2.5, 0.6), V(1.55, 2.5, 0.6), V(1.6, 0.4, 0.8), V(-1.6, 0.4, 0.8)] },
      F: { lp: V(0, -2.4, 0), lry: -0.15, ls: 0.82, t: [V(-1.45, -0.1, 0.7), V(-0.48, 0.3, 0.7), V(0.48, 0.3, 0.7), V(1.45, -0.1, 0.7)] },
      dock: true, ts: 0.75
    };
    if (aspect < 1.25) return {
      dist: 12, look: V(0, 0.7, 0),
      H: { lp: V(0, -1.5, 0), lry: -0.5, ls: 0.9, t: [V(-2.3, -0.2, 0.5), V(2.3, 0.2, 0.4), V(2.0, -2.4, 0.9), V(-2.0, -2.5, 0.9)] },
      E: { lp: V(0, 0.35, 0), lry: -0.3, ls: 0.55, t: [V(-2.35, 2.45, 0.5), V(2.35, 2.45, 0.5), V(2.35, 0.65, 0.8), V(-2.35, 0.65, 0.8)] },
      F: { lp: V(0, -1.5, 0), lry: -0.2, ls: 0.9, t: [V(-2.4, 0.6, 0.6), V(-0.8, 1.05, 0.6), V(0.8, 1.05, 0.6), V(2.4, 0.6, 0.6)] },
      dock: true, ts: 0.85
    };
    return {
      dist: 10, look: V(0, 0.75, 0),
      H: { lp: V(2.05, -0.35, 0), lry: -0.55, ls: 1, t: [V(0.05, 2.15, 0.6), V(3.8, 1.95, 0.3), V(3.9, -0.55, 1), V(0.35, -0.95, 1.1)] },
      E: { lp: V(0, -0.75, 0), lry: -0.3, ls: 0.72, t: [V(-2.45, 1.6, 0.4), V(2.45, 1.6, 0.4), V(-2.45, -1.0, 0.6), V(2.45, -1.0, 0.6)] },
      F: { lp: V(2.05, -0.35, 0), lry: -0.42, ls: 1, t: [V(0.4, 1.8, 0.6), V(1.5, 2.55, 0.4), V(2.6, 2.55, 0.4), V(3.7, 1.8, 0.6)] },
      dir: ['left', 'right', 'left', 'right'], top: 170, ts: 1
    };
  }
  let L;

  // ---------- HTML-слои ----------
  const ph = {}; document.querySelectorAll('.story [data-ph]').forEach(e => ph[e.dataset.ph] = e);
  const cards = [...document.querySelectorAll('.story .callout')];
  const setVis = (el, o, dy = 0, base = '') => {
    el.style.opacity = o.toFixed(3);
    el.style.visibility = o < 0.02 ? 'hidden' : 'visible';
    el.style.transform = base + ` translateY(${(dy * (1 - o)).toFixed(1)}px)`;
  };

  // ---------- размер ----------
  let vw = 1, vh = 1;
  function resize() {
    const r = canvas.getBoundingClientRect(); vw = r.width; vh = r.height;
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh; L = layout(camera.aspect);
    story.classList.toggle('dock', !!L.dock);
    story.classList.toggle('short', !L.dock && vh < 860);
    L.top = !L.dock && vh < 700 ? 140 : L.top;
    cards.forEach(c => { c.style.transform = ''; });
    camera.position.set(0, 2.4, L.dist); camera.lookAt(L.look); camera.updateProjectionMatrix();
    tick(true);
  }

  // ---------- скролл и мышь ----------
  let p = 0, pSmooth = 0, mx = 0, my = 0, mxs = 0, mys = 0;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  function readScroll() {
    const r = story.getBoundingClientRect();
    p = clamp(-r.top / (r.height - innerHeight));
  }
  addEventListener('scroll', readScroll, { passive: true });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  // кнопка «Подробнее» в первом экране листает к описанию
  document.querySelectorAll('.hero-text a[href="#services"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const top = story.getBoundingClientRect().top + scrollY + (story.offsetHeight - innerHeight) * 0.5;
    scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }));

  const tmpV = new THREE.Vector3(), tmpE = new THREE.Euler();
  let visible = true, last = -1;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(story);

  function tick(force) {
    const now = performance.now() / 1000;
    pSmooth += (p - pSmooth) * (reduce ? 1 : 0.12);
    mxs += (mx - mxs) * 0.05; mys += (my - mys) * 0.05;
    const P = pSmooth;
    const a = ss(0.1, 0.38, P), b = ss(0.68, 0.9, P);
    const e = a * (1 - b);

    // ноутбук
    const lp = new THREE.Vector3().copy(L.H.lp).lerp(L.E.lp, a).lerp(L.F.lp, b);
    lap.position.copy(lp);
    const bob = reduce ? 0 : Math.sin(now * 0.9) * 0.06;
    lap.position.y += bob * (1 - e);
    lap.rotation.y = THREE.MathUtils.lerp(THREE.MathUtils.lerp(L.H.lry, L.E.lry, a), L.F.lry, b) + mxs * 0.25 + (reduce ? 0 : Math.sin(now * 0.35) * 0.05);
    lap.rotation.x = 0.08 + e * 0.32 + mys * 0.08;
    lap.scale.setScalar(THREE.MathUtils.lerp(THREE.MathUtils.lerp(L.H.ls, L.E.ls, a), L.F.ls, b));
    if (force || Math.abs(e - last) > 1e-4) {
      for (const q of parts) {
        q.obj.position.copy(q.hp).addScaledVector(q.op, e);
        q.obj.rotation.set(q.hr.x + q.or.x * e, q.hr.y + q.or.y * e, q.hr.z + q.or.z * e);
      }
      last = e;
    }

    rotor.rotation.y += 0.02 + e * 0.25;
    // плитки
    tiles.forEach((t, i) => {
      t.position.copy(L.H.t[i]).lerp(L.E.t[i], a).lerp(L.F.t[i], b);
      if (!reduce) { t.position.y += Math.sin(now * 1.1 + i * 2.1) * 0.12 * (1 - e * 0.6); t.position.x += Math.cos(now * 0.7 + i) * 0.05; }
      t.rotation.y = (reduce ? 0.3 : Math.sin(now * 0.6 + i * 1.7) * 0.45) * (1 - e * 0.7) + (i === 1 ? -0.2 : 0.2) * e;
      t.rotation.x = (reduce ? 0 : Math.sin(now * 0.8 + i) * 0.15) + mys * 0.2;
      t.rotation.z = (reduce ? 0 : Math.sin(now * 0.5 + i * 3) * 0.08);
      t.scale.setScalar(L.ts * (0.85 + 0.25 * e));
    });

    // HTML
    const oHero = 1 - ss(0.03, 0.14, P);
    setVis(ph.hero, oHero, -30, innerWidth > 900 ? 'translateY(-50%)' : '');
    setVis(ph.hint, 1 - ss(0.0, 0.06, P), 0, 'translateX(-50%)');
    const oMid = ss(0.3, 0.42, P) * (1 - ss(0.64, 0.72, P));
    setVis(ph.title, oMid, 20);
    setVis(ph.final, ss(0.8, 0.9, P), 30, innerWidth > 900 ? 'translateY(-50%)' : '');
    const placed = [];
    cards.forEach((c, i) => {
      const o = ss(0.33 + i * 0.03, 0.45 + i * 0.03, P) * (1 - ss(0.63, 0.7, P));
      c.style.opacity = o.toFixed(3);
      c.style.visibility = o < 0.02 ? 'hidden' : 'visible';
      if (o < 0.02) return;
      if (L.dock) { c.style.transform = `translateY(${((1 - o) * 24).toFixed(1)}px)`; return; }
      tmpV.copy(tiles[i].position).project(camera);
      const sx = (tmpV.x * 0.5 + 0.5) * vw, sy = (-tmpV.y * 0.5 + 0.5) * vh;
      const d = L.dir[i];
      c.dataset.dir = d;
      const cw = c.offsetWidth, ch = c.offsetHeight, r = vh * 0.075 * L.ts;
      let x, y, dx = 0, dy = 0;
      if (d === 'left' || d === 'right') {
        x = d === 'left' ? sx - r - 36 - cw : sx + r + 36; y = sy - ch / 2; dx = d === 'left' ? -16 : 16;
      } else {
        x = sx - cw / 2; y = d === 'up' ? sy - r - 40 - ch : sy + r + 40; dy = d === 'up' ? -16 : 16;
      }
      x = clamp(x, 8, vw - cw - 8);
      placed.push({ c, d, x, y, ch, o, dx, dy });
    });
    // карточки одной стороны не налезают друг на друга
    const top = L.top || 70, gapY = 12;
    for (const side of ['left', 'right', 'up', 'down']) {
      const col = placed.filter(q => q.d === side).sort((m, n) => m.y - n.y);
      if (!col.length) continue;
      for (let k = 0; k < col.length; k++) col[k].y = Math.max(col[k].y, k ? col[k - 1].y + col[k - 1].ch + gapY : top);
      const over = col[col.length - 1].y + col[col.length - 1].ch - (vh - 8);
      if (over > 0) {
        col[col.length - 1].y -= over;
        for (let k = col.length - 2; k >= 0; k--) col[k].y = Math.min(col[k].y, col[k + 1].y - col[k].ch - gapY);
      }
    }
    for (const q of placed) q.c.style.transform = `translate(${(q.x + (1 - q.o) * q.dx).toFixed(1)}px,${(q.y + (1 - q.o) * q.dy).toFixed(1)}px)`;

    renderer.render(scene, camera);
  }

  function loop() {
    requestAnimationFrame(loop);
    if (visible) tick(false);
  }
  addEventListener('resize', resize);
  readScroll(); resize(); loop();
}
