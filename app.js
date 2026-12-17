import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const uzCars = [
  {
    id: 'onix', name: 'Chevrolet Onix', tag: 'Sedan • UzAuto', spec: '1.2L Turbo • 3 porshen • 75.0×90.5 mm',
    cylinders: 3, boreMm: 75.0, strokeMm: 90.5, hasTurbo: true, gearboxType: '6AT',
    chassis: { wheelOuterR: 2.04, wheelInnerR: 1.26, tireHalfW: 0.45, wheelbase: 11.8, halfTrackZ: 3.98, spokeCount: 6, label: 'R16 Mos o‘lcham • Baza (11.8)' },
    exhaust: { label: 'Onix 1.2T (Downpipe + katalizator + rezonator + chap 1 ta qiyshiq xrom nasadka)', side: 1, dual: false, pipeR: 0.085, tipR: 0.115, mufflerLen: 1.48, mufflerR: 0.23, tipStyle: 'chrome', tipAngle: -0.26, smokeColor: 0xcbd5e1 }
  },
  {
    id: 'tracker', name: 'Chevrolet Tracker', tag: 'Krossover • UzAuto', spec: '1.2L Turbo • 3 porshen • 75.0×90.5 mm',
    cylinders: 3, boreMm: 75.0, strokeMm: 90.5, hasTurbo: true, gearboxType: '6AT',
    chassis: { wheelOuterR: 2.24, wheelInnerR: 1.40, tireHalfW: 0.52, wheelbase: 11.6, halfTrackZ: 4.16, spokeCount: 5, label: 'R17 Krossover • Baza (11.6)' },
    exhaust: { label: 'Tracker 1.2T (Krossover trassa + o‘ng katta banka + qalin xrom nasadka)', side: -1, dual: false, pipeR: 0.092, tipR: 0.128, mufflerLen: 1.68, mufflerR: 0.27, tipStyle: 'chrome', tipAngle: -0.22, smokeColor: 0xcbd5e1 }
  },
  {
    id: 'cobalt', name: 'Chevrolet Cobalt', tag: 'Sedan • UzAuto / GM', spec: '1.5L B15D2 • 4 porshen • 74.7×84.7 mm',
    cylinders: 4, boreMm: 74.7, strokeMm: 84.7, hasTurbo: false, gearboxType: '6AT',
    chassis: { wheelOuterR: 2.00, wheelInnerR: 1.20, tireHalfW: 0.43, wheelbase: 12.1, halfTrackZ: 3.94, spokeCount: 5, label: 'R15 Mos o‘lcham • Baza (12.1)' },
    exhaust: { label: 'Cobalt 1.5L (Katalizator + o‘rta rezonator + o‘ng 1 ta nasadka)', side: -1, dual: false, pipeR: 0.082, tipR: 0.102, mufflerLen: 1.45, mufflerR: 0.24, tipStyle: 'steel', tipAngle: -0.35, smokeColor: 0xd1d5db }
  },
  {
    id: 'gentra', name: 'Chevrolet Lacetti / Gentra', tag: 'Sedan • GM Uzbekistan', spec: '1.5L DOHC • 4 porshen • 74.7×84.7 mm',
    cylinders: 4, boreMm: 74.7, strokeMm: 84.7, hasTurbo: false, gearboxType: '6AT',
    chassis: { wheelOuterR: 2.04, wheelInnerR: 1.24, tireHalfW: 0.46, wheelbase: 11.95, halfTrackZ: 3.96, spokeCount: 7, label: 'R15 Mos o‘lcham • Dual • Baza (11.95)' },
    exhaust: { label: 'Gentra 1.5L (Ikki tarmoqli Dual sport trassa + 2 ta xrom nasadka)', side: 1, dual: true, pipeR: 0.084, tipR: 0.118, mufflerLen: 1.55, mufflerR: 0.24, tipStyle: 'chrome', tipAngle: -0.24, smokeColor: 0xcbd5e1 }
  },
  {
    id: 'nexia3', name: 'Chevrolet Nexia 3', tag: 'Sedan • GM Uzbekistan', spec: '1.5L • 4 porshen • 74.7×84.7 mm',
    cylinders: 4, boreMm: 74.7, strokeMm: 84.7, hasTurbo: false, gearboxType: '6AT',
    chassis: { wheelOuterR: 1.96, wheelInnerR: 1.18, tireHalfW: 0.41, wheelbase: 11.3, halfTrackZ: 3.82, spokeCount: 5, label: 'R15 Mos o‘lcham • Baza (11.3)' },
    exhaust: { label: 'Nexia 3 1.5L (Standart rezonator + chap 1 ta pastga qaragan chiqish)', side: 1, dual: false, pipeR: 0.078, tipR: 0.094, mufflerLen: 1.38, mufflerR: 0.22, tipStyle: 'steel', tipAngle: -0.55, smokeColor: 0xd1d5db }
  },
  {
    id: 'spark', name: 'Chevrolet Spark', tag: 'Xetchbek • GM Uzbekistan', spec: '1.25L • 4 porshen • 71.1×78.7 mm',
    cylinders: 4, boreMm: 71.1, strokeMm: 78.7, hasTurbo: false, gearboxType: 'CVT',
    chassis: { wheelOuterR: 1.82, wheelInnerR: 1.08, tireHalfW: 0.37, wheelbase: 10.2, halfTrackZ: 3.58, spokeCount: 5, label: 'R14 Mos o‘lcham • Baza (10.2)' },
    exhaust: { label: 'Spark 1.25L (Qisqa ixcham trassa + kichik banka + o‘ng nasadka)', side: -1, dual: false, pipeR: 0.068, tipR: 0.086, mufflerLen: 1.12, mufflerR: 0.20, tipStyle: 'steel', tipAngle: -0.32, smokeColor: 0xd1d5db }
  },
  {
    id: 'damas', name: 'Chevrolet Damas', tag: 'Mikroven • UzAuto', spec: '0.8L • 3 porshen • 68.5×72.0 mm',
    cylinders: 3, boreMm: 68.5, strokeMm: 72.0, hasTurbo: false, gearboxType: 'Mexanik',
    chassis: { wheelOuterR: 1.74, wheelInnerR: 0.98, tireHalfW: 0.35, wheelbase: 9.0, halfTrackZ: 3.28, spokeCount: 4, label: 'R12 Mos o‘lcham • Baza (9.0)' },
    exhaust: { label: 'Damas 0.8L (Qisqa chap chiqishli mikroven trassasi)', side: 1, dual: false, pipeR: 0.062, tipR: 0.072, mufflerLen: 1.02, mufflerR: 0.19, tipStyle: 'steel', tipAngle: -0.45, smokeColor: 0xdbeafe }
  },
  {
    id: 'labo', name: 'Chevrolet Labo', tag: 'Yuk avtomobili • UzAuto', spec: '0.8L • 3 porshen • 68.5×72.0 mm',
    cylinders: 3, boreMm: 68.5, strokeMm: 72.0, hasTurbo: false, gearboxType: 'Mexanik',
    chassis: { wheelOuterR: 1.78, wheelInnerR: 1.00, tireHalfW: 0.37, wheelbase: 9.25, halfTrackZ: 3.34, spokeCount: 4, label: 'R12C Mos o‘lcham • Baza (9.25)' },
    exhaust: { label: 'Labo 0.8L (Yuk mashinasi uchun to‘g‘ri o‘ng trassa)', side: -1, dual: false, pipeR: 0.064, tipR: 0.076, mufflerLen: 1.08, mufflerR: 0.20, tipStyle: 'steel', tipAngle: -0.38, smokeColor: 0xdbeafe }
  }
];

const moduleMeta = {
  drivetrain: { title: 'YURISH QISMI', infoTitle: 'Yurish qismi (Drivetrain)', infoDesc: 'O‘rta tayanch podshipnikli kardan vali, quyma orqa reduktor, yarim o‘qlar, katta balonlar va glushitel trassasi.' },
  brakes: { title: 'TORMOZ TIZIMI', infoTitle: 'Tormoz va ABS tizimi (Ultra sahna)', infoDesc: '4 ta o‘q, 4 ta balon, ventilyatsiyali/teshikli/ariqli disklar, yoy kalodkalar, chang manjetli supportlar va ABS bloki + 4 ta trubka.' },
  steering_chassis: { title: 'RUL VA XADAVOY', infoTitle: 'Rul va xadavoy qismi', infoDesc: 'Uzaytirilgan baza, kardan tayanch kronshteyni, yarim shaffof benzobak, benzin nasosi va g‘ildirak harakati.' }
};

let selectedCar = uzCars[0];
let currentModule = 'drivetrain';
let isBraking = false;
let isAbsEnabled = true;
let wheelSpeed = 0;

function strip5MTAndEngineModuleUI() {
  const modulesScreen = document.getElementById('modulesScreen');
  if (modulesScreen) {
    modulesScreen.querySelectorAll('button, [data-module], [onclick]').forEach((el) => {
      const attr = `${el.getAttribute('data-module') || ''} ${el.getAttribute('onclick') || ''}`;
      if (attr.includes('engine_gearbox')) {
        el.remove();
      }
    });
  }

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeValue && /\b5MT\b/i.test(node.nodeValue)) {
      textNodes.push(node);
    }
  }
  textNodes.forEach((tn) => {
    tn.nodeValue = tn.nodeValue
      .replace(/\s*\/\s*5MT/gi, '')
      .replace(/5MT\s*\/\s*/gi, '')
      .replace(/\b5MT\b/gi, '');
  });
}

function ensureTurboButton() {
  const selector = document.querySelector('.part-selector');
  if (!selector || document.querySelector('.part-btn[data-part="turbo"]')) return;
  const btn = document.createElement('button');
  btn.className = 'part-btn';
  btn.dataset.part = 'turbo';
  btn.textContent = 'Turbina (Turbo)';
  btn.onclick = () => window.selectPart('turbo');
  const exhaustBtn = selector.querySelector('.part-btn[data-part="exhaust"]');
  if (exhaustBtn && exhaustBtn.nextSibling) {
    selector.insertBefore(btn, exhaustBtn.nextSibling);
  } else {
    selector.appendChild(btn);
  }
}

function ensureFuelTankButton() {
  const selector = document.querySelector('.part-selector');
  if (!selector || document.querySelector('.part-btn[data-part="fueltank"]')) return;
  const btn = document.createElement('button');
  btn.className = 'part-btn';
  btn.dataset.part = 'fueltank';
  btn.textContent = 'Benzobak va Benzin nasosi';
  btn.onclick = () => window.selectPart('fueltank');
  selector.appendChild(btn);
}

function ensureBrakeControls() {
  const controlsBar = document.querySelector('.controls, .hud-controls, .action-bar') || document.getElementById('sceneHud');
  if (!controlsBar) return;

  if (!document.getElementById('btnBrake')) {
    const btn = document.createElement('button');
    btn.id = 'btnBrake';
    btn.className = 'ctrl-btn';
    btn.textContent = '🛑 Tormozni bosish (Kalodka)';
    btn.onclick = () => window.toggleBrake();
    controlsBar.appendChild(btn);
  }

  if (!document.getElementById('btnAbs')) {
    const absBtn = document.createElement('button');
    absBtn.id = 'btnAbs';
    absBtn.className = 'ctrl-btn active';
    absBtn.textContent = 'ABS: YOQILGAN';
    absBtn.onclick = () => {
      isAbsEnabled = !isAbsEnabled;
      absBtn.textContent = isAbsEnabled ? 'ABS: YOQILGAN' : "ABS: O'CHIRILGAN";
      absBtn.classList.toggle('active', isAbsEnabled);
      if (currentModule === 'brakes') showPartInfo('brakes');
    };
    controlsBar.appendChild(absBtn);
  }
}

function updateBrakeButtonUI() {
  const btn = document.getElementById('btnBrake');
  if (btn) {
    btn.textContent = isBraking ? '🟢 Tormozni qo‘yib yuborish' : '🛑 Tormozni bosish (Kalodka)';
    btn.classList.toggle('active', isBraking);
  }
  const absBtn = document.getElementById('btnAbs');
  if (absBtn) {
    absBtn.textContent = isAbsEnabled ? 'ABS: YOQILGAN' : "ABS: O'CHIRILGAN";
    absBtn.classList.toggle('active', isAbsEnabled);
  }
}

function ensureInfoExtraLine() {
  const panel = document.getElementById('infoPanel');
  if (!panel || document.getElementById('partExtra')) return;
  const extra = document.createElement('div');
  extra.id = 'partExtra';
  extra.style.marginTop = '8px';
  extra.style.fontSize = '12px';
  extra.style.opacity = '0.88';
  extra.style.lineHeight = '1.45';
  const descEl = document.getElementById('partDesc');
  if (descEl && descEl.parentNode) {
    descEl.parentNode.insertBefore(extra, descEl.nextSibling);
  } else {
    panel.appendChild(extra);
  }
}

function renderCarGrid() {
  const gridEl = document.getElementById('carGrid');
  if (!gridEl) return;
  gridEl.innerHTML = '';
  uzCars.forEach((car) => {
    const btn = document.createElement('button');
    btn.className = `car-card ${car.id === selectedCar.id ? 'selected' : ''}`;
    btn.innerHTML = `
      <div class="car-tag">${car.tag}</div>
      <div class="car-name">${car.name}</div>
      <div class="car-spec">${car.spec}</div>
    `;
    btn.onclick = () => {
      selectedCar = car;
      const labelEl = document.getElementById('selectedCarLabel');
      if (labelEl) {
        labelEl.textContent = `${car.name} (${car.chassis.label})`;
      }
      renderCarGrid();
      rebuildEngineForCar(selectedCar);
      if (currentModule === 'brakes' && brakeOnlyGroup.visible) {
        buildStandaloneBrakeScene();
      }
      strip5MTAndEngineModuleUI();
    };
    gridEl.appendChild(btn);
  });
}

function setActiveScreen(screenId) {
  document.getElementById('garageScreen')?.classList.toggle('active', screenId === 'garageScreen');
  document.getElementById('modulesScreen')?.classList.toggle('active', screenId === 'modulesScreen');
  document.getElementById('sceneHud')?.classList.toggle('active', screenId === 'sceneHud');
  strip5MTAndEngineModuleUI();
  ensureBrakeControls();
  updateBrakeButtonUI();
}

const container = document.getElementById('canvas-container') || document.body;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050a14);
scene.fog = new THREE.FogExp2(0x050a14, 0.012);

const defaultCamPos = new THREE.Vector3(12.2, 7.4, 15.8);
const defaultTarget = new THREE.Vector3(-4.0, -1.25, 0);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 150);
camera.position.copy(defaultCamPos);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.32;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.032).texture;
pmrem.dispose();

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.copy(defaultTarget);

const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
keyLight.position.set(9, 14, 11);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 50;
const d = 16.0;
keyLight.shadow.camera.left = -d;
keyLight.shadow.camera.right = d;
keyLight.shadow.camera.top = d;
keyLight.shadow.camera.bottom = -d;
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.25);
fillLight.position.set(-10, 6, 9);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
rimLight.position.set(-8, 7, -11);
scene.add(rimLight);

const groundY = -3.85;
const grid = new THREE.GridHelper(60, 60, 0x1e3a5f, 0x0b1626);
grid.position.y = groundY;
scene.add(grid);

function createMetalMaps() {
  const size = 128;
  const bumpCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  bumpCanvas.width = roughCanvas.width = size;
  bumpCanvas.height = roughCanvas.height = size;

  const bCtx = bumpCanvas.getContext('2d');
  const rCtx = roughCanvas.getContext('2d');
  const bImg = bCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  for (let i = 0; i < bImg.data.length; i += 4) {
    const bVal = 105 + Math.floor(Math.random() * 55);
    const rVal = 140 + Math.floor(Math.random() * 80);
    bImg.data[i] = bImg.data[i + 1] = bImg.data[i + 2] = bVal;
    bImg.data[i + 3] = 255;
    rImg.data[i] = rImg.data[i + 1] = rImg.data[i + 2] = rVal;
    rImg.data[i + 3] = 255;
  }

  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  const roughTex = new THREE.CanvasTexture(roughCanvas);
  [bumpTex, roughTex].forEach((t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(5, 5);
  });
  return { bumpTex, roughTex };
}

function createRotorSurfaceTextures() {
  const size = 512;
  const roughCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  roughCanvas.width = bumpCanvas.width = size;
  roughCanvas.height = bumpCanvas.height = size;

  const rCtx = roughCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  rCtx.fillStyle = '#484848';
  rCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 1) {
    const wave = Math.sin(y * 0.35) * 14;
    const bShade = Math.max(70, Math.min(195, Math.floor(128 + wave + (Math.random() - 0.5) * 28)));
    bCtx.strokeStyle = `rgb(${bShade},${bShade},${bShade})`;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(size, y);
    bCtx.stroke();

    const rShade = Math.max(55, Math.min(165, Math.floor(92 - wave * 0.6 + (Math.random() - 0.5) * 32)));
    rCtx.strokeStyle = `rgb(${rShade},${rShade},${rShade})`;
    rCtx.beginPath();
    rCtx.moveTo(0, y);
    rCtx.lineTo(size, y);
    rCtx.stroke();
  }

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  roughTex.wrapS = roughTex.wrapT = THREE.RepeatWrapping;
  bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
  roughTex.repeat.set(2, 2);
  bumpTex.repeat.set(2, 2);
  return { roughTex, bumpTex };
}

function createCurvedPadGeometry(innerR, outerR, arcAngle, thickness, segments = 24) {
  const shape = new THREE.Shape();
  const startA = -arcAngle * 0.5;
  const endA = arcAngle * 0.5;

  shape.absarc(0, 0, outerR, startA, endA, false);
  shape.absarc(0, 0, innerR, endA, startA, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.01,
    bevelThickness: 0.01,
    curveSegments: segments
  });
  geo.center();
  return geo;
}

const { bumpTex: castBumpTex, roughTex: castRoughTex } = createMetalMaps();

const gearRatios = {
  N: { factor: 0, activeIndex: -1, label: "Neytral (N) — Muftalar o'rtada, moment uzatilmaydi" },
  '1': { factor: 0.28, activeIndex: 0, label: "1-uzatma — Katta ikkilamchi shesternya ulangan" },
  '2': { factor: 0.48, activeIndex: 1, label: "2-uzatma — 2-juftlik ulangan" },
  '3': { factor: 0.72, activeIndex: 2, label: "3-uzatma — 3-juftlik ulangan" },
  '4': { factor: 0.96, activeIndex: 3, label: "4-uzatma — 4-juftlik ulangan" },
  '5': { factor: 1.18, activeIndex: 4, label: "5-uzatma — Kichik ikkilamchi shesternya ulangan" },
  R: { factor: -0.32, activeIndex: 5, label: "Orqaga (R) — Orqaga uzatma shesternyasi ulangan" }
};
let currentGear = '1';

const partsData = {
  block: { title: "Silindrlar bloki", category: "Blok guruhi", desc: "Shaffof ko'rgazma blok va silindr gilzalari.", focusPos: [5.4, 2.2, 6.2], focusTarget: [0, -0.05, 0] },
  gearbox: { title: "Uzatmalar qutisi (To'liq)", category: "Transmissiya moduli", desc: "Kirish/chiqish vallari, 6 juft shesternya va sinxronizator muftalari.", focusPos: [-8.2, 1.35, 6.4], focusTarget: [-4.95, -1.25, 0.72] },
  brakes: { title: "Tormoz va ABS tizimi", category: "Ultra tormoz + ABS sahnasi", desc: "4 ta o‘q, 4 ta balon, ventilyatsiyali/teshikli/ariqli disklar, yoy kalodkalar, chang manjetli supportlar va ABS bloki + 4 ta trubka.", focusPos: [0, 6.2, 13.5], focusTarget: [0, -1.6, 0] },
  drivetrain: { title: "Yurish qismi (Kardan tayanch + Orqa reduktor + Katta balonlar)", category: "Yurish tizimi", desc: "O‘rta tayanch podshipnikli kardan vali, quyma orqa reduktor, yarim o‘qlar va shassiga mos katta balonlar.", focusPos: [-23.0, 5.5, 20.5], focusTarget: [-9.8, -1.85, 0.28] },
  fueltank: { title: "Yarim shaffof Benzobak va Benzin nasosi", category: "Yonilg‘i ta'minoti tizimi", desc: "Shassi ostida to‘g‘ri balandlikda joylashgan yarim shaffof benzobak, ichki benzin sathi, nasos moduli, prujinalar va yonilg‘i trubasi.", focusPos: [-11.5, 2.5, 7.2], focusTarget: [-8.2, -1.85, 1.15] },
  alternator: { title: "Generator (Alternator)", category: "Elektr ta'minoti", desc: "Sovitish tirqishli korpus, mis stator chulg'ami va shkiv.", focusPos: [6.8, 1.4, 4.6], focusTarget: [3.45, 0.52, 1.12] },
  starter: { title: "Starter", category: "O't oldirish mexanizmi", desc: "Elektromotor, tortuvchi rele va maxovikka ilashuvchi shesternya.", focusPos: [-6.6, 0.35, 4.7], focusTarget: [-2.55, -1.25, 0.92] },
  oilfilter: { title: "Moy filtri", category: "Moyni tozalash", desc: "Dvigatel moyidagi iflosliklarni ushlab qoluvchi filtr.", focusPos: [-1.4, -0.8, 4.4], focusTarget: [-1.35, -1.55, 1.25] },
  sensors: { title: "DPKV Datchik", category: "Elektron boshqaruv", desc: "Tirsakli val RPM va holatini aniqlovchi datchik.", focusPos: [3.8, -0.6, 4.2], focusTarget: [2.25, -1.5, 1.0] },
  timing: { title: "GRM va Zanjir", category: "Gaz taqsimlash uzatmasi", desc: "Zanjir va roliklar orqali taqsimlash vallarini aylantiradi.", focusPos: [6.5, 1.4, 3.8], focusTarget: [2.85, 0.0, 0] },
  pump: { title: "Suv nasosi (Pompa)", category: "Sovitish tizimi", desc: "Sovitish suyuqligini aylantiruvchi pompa.", focusPos: [6.4, 0.8, 4.5], focusTarget: [3.05, -0.42, 0.72] },
  head: { title: "Kallak (GBTs)", category: "Alyuminiy kallak", desc: "Silindrlar bloki kallagi va klapan qopqog'i.", focusPos: [4.8, 3.8, 5.4], focusTarget: [0, 1.5, 0] },
  valvetrain: { title: "Raspredval va Klapanlar", category: "Gaz taqsimlash", desc: "Kirish/chiqarish vallari va prujinali klapanlar.", focusPos: [4.5, 3.3, 4.6], focusTarget: [0.6, 1.15, 0] },
  coils: { title: "Katushkalar (COP)", category: "O't oldirish", desc: "Har bir silindr ustiga o'rnatilgan elektron g'altaklar.", focusPos: [3.6, 4.2, 4.4], focusTarget: [0, 2.25, 0.05] },
  injectors: { title: "Injektor va Rampa", category: "Yonilg'i purkash", desc: "Yonilg'i rampasi va forsunkalar.", focusPos: [2.8, 2.9, 5.2], focusTarget: [0, 1.45, 1.2] },
  intake: { title: "Kiritish kollektori", category: "Havo kiritish", desc: "Kiritish kollektori va drossel tuguni.", focusPos: [3.4, 2.2, 6.4], focusTarget: [0.3, 0.85, 1.5] },
  exhaust: { title: "Chiqarish kollektori va Glushitel trassasi", category: "Chiqindi gazlar", desc: "Kollektor, katalizator, rezonator, issiqlik qalqoni, glushitel bankasi, podveska ilgaklari, nasadka va gaz oqimi.", focusPos: [-15.8, 2.4, -11.5], focusTarget: [-8.5, -2.05, -1.2] },
  turbo: { title: "Turbokompressor (Turbina)", category: "Majburiy puflash", desc: "Issiq turbina chig'anog'i, alyuminiy kompressor qismi, wastgate aktuatori va moy liniyasi.", focusPos: [4.2, 0.85, -5.6], focusTarget: [0.25, -0.15, -1.78] },
  piston: { title: "Porshen", category: "Porshen guruhi", desc: "Silindr ichida yuqori-pastga harakatlanib, yonish bosimini shatunga uzatuvchi porshen.", focusPos: [3.6, 1.4, 4.8], focusTarget: [0, 0.2, 0] },
  conrod: { title: "Shatunlar", category: "KSHM", desc: "Porshen va tirsakli valni bog'lovchi shatunlar.", focusPos: [3.8, 0.2, 4.8], focusTarget: [0, -0.5, 0] },
  crankshaft: { title: "Tirsakli val (Protivo-vesli)", category: "KSHM", desc: "Protivo-veslar, tayanch bo'yinlar va shatun bo'yinlari bilan jihozlangan val.", focusPos: [4.6, -0.4, 5.4], focusTarget: [0, -1.25, 0] },
  flywheel: { title: "Maxovik", category: "Transmissiya", desc: "Aylanishni barqarorlashtiruvchi maxovik.", focusPos: [-6.4, 0.4, 4.5], focusTarget: [-3.12, -1.25, 0] },
  sump: { title: "Poddon", category: "Moy tizimi", desc: "Moy saqlovchi karter tagligi.", focusPos: [4.2, -1.4, 5.2], focusTarget: [0, -2.35, 0] }
};

const matCastAlum = new THREE.MeshStandardMaterial({ color: 0xaeb7c2, roughness: 0.55, roughnessMap: castRoughTex, metalness: 0.85, bumpMap: castBumpTex, bumpScale: 0.016 });
const matMachinedSteel = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.96 });
const matDarkSteel = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.42, roughnessMap: castRoughTex, metalness: 0.91, bumpMap: castBumpTex, bumpScale: 0.011 });
const matGearBronze = new THREE.MeshStandardMaterial({ color: 0xc29b61, roughness: 0.28, metalness: 0.92, bumpMap: castBumpTex, bumpScale: 0.01 });
const matSynchroSleeve = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.85 });
const matBoltSteel = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.18, metalness: 0.97 });
const matChainSteel = new THREE.MeshStandardMaterial({ color: 0x9aa5b4, roughness: 0.25, metalness: 0.94 });
const matPumpAlum = new THREE.MeshStandardMaterial({ color: 0xc0c9d4, roughness: 0.36, roughnessMap: castRoughTex, metalness: 0.88, bumpMap: castBumpTex, bumpScale: 0.012 });
const matCopperWinding = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.32, metalness: 0.88, bumpMap: castBumpTex, bumpScale: 0.01 });
const matFilterCan = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.34, metalness: 0.68, bumpMap: castBumpTex, bumpScale: 0.01 });
const matSensorBody = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.38, metalness: 0.45 });
const matBlackPlastic = new THREE.MeshStandardMaterial({ color: 0x161a22, roughness: 0.48, metalness: 0.14 });
const matRubberHanger = new THREE.MeshStandardMaterial({ color: 0x1e242d, roughness: 0.86, metalness: 0.06 });
const matHeatShield = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.34, roughnessMap: castRoughTex, metalness: 0.9, bumpMap: castBumpTex, bumpScale: 0.022 });
const matTireSidewall = new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.82, metalness: 0.05, bumpMap: castBumpTex, bumpScale: 0.018 });
const matTireTread = new THREE.MeshStandardMaterial({ color: 0x222934, roughness: 0.88, metalness: 0.08, bumpMap: castBumpTex, bumpScale: 0.028 });
const matRimAlloy = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.95 });
const matBrakeRotor = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.24, metalness: 0.93, bumpMap: castBumpTex, bumpScale: 0.012 });
const matBrakeCaliper = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.32, metalness: 0.68 });
const matBrakePad = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45, metalness: 0.25 });
const matInjectorBody = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.32, metalness: 0.28 });
const matFuelRail = new THREE.MeshStandardMaterial({ color: 0xd0d7e2, roughness: 0.2, metalness: 0.93 });
const matExhaustSteel = new THREE.MeshStandardMaterial({ color: 0x7c5d4c, roughness: 0.54, roughnessMap: castRoughTex, metalness: 0.84, bumpMap: castBumpTex, bumpScale: 0.018 });
const matExhaustChrome = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.1, metalness: 0.99 });
const matTurbineHot = new THREE.MeshStandardMaterial({ color: 0x5c3c2e, roughness: 0.58, roughnessMap: castRoughTex, metalness: 0.86, bumpMap: castBumpTex, bumpScale: 0.02 });
const matTankShellSolid = new THREE.MeshStandardMaterial({ color: 0x2b3544, roughness: 0.44, roughnessMap: castRoughTex, metalness: 0.35, bumpMap: castBumpTex, bumpScale: 0.014 });
const matTankGlassHalf = new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.24, roughness: 0.06, metalness: 0.04, ior: 1.48, depthWrite: false });
const matFuelLiquid = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.52, roughness: 0.12, metalness: 0.05, depthWrite: false });
const matFuelPumpWhite = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.32, metalness: 0.18 });
const matFuelLineBlue = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.28, metalness: 0.22 });
const matAcrylic = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.05, ior: 1.5, depthWrite: false });
const matGearboxGlass = new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.15, roughness: 0.06, metalness: 0.08, ior: 1.5, depthWrite: false });
const matSleeve = new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.14, roughness: 0.07, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false });

let clickableMeshes = [];
let partGroups = {};
const engineGroup = new THREE.Group();
scene.add(engineGroup);

const brakeOnlyGroup = new THREE.Group();
brakeOnlyGroup.visible = false;
scene.add(brakeOnlyGroup);

let brakeOnlyWheels = [];
let brakeOnlyPads = [];
let brakeOnlyRotors = [];
let brakeOnlyPulseMats = [];
let brakeOnlyPulsePhase = 0;

let xPositions = [];
let phaseOffsets = [];
let valves = [];
let sprayMeshes = [];
let exhaustPlumes = [];
let pistons = [];
let conrods = [];
let movableGroups = [];
let brakePads = [];
let crankGroup, crankSprocket, intakeCam, exhaustCam, camGears, tensionerRoller, guideRoller;
let pumpPulleyGroup, altPulleyGroup, starterPinion, inputShaft, outputShaft, gearPairs, synchros;
let diffGear, leftAxleUnit, rightAxleUnit, rearLeftWheel, rearRightWheel, propShaft, turboImpeller;
let fuelLiquidMesh, fuelPumpMotorMesh, fuelPulseSphere, fuelPulseMat;

let crankThrowRadius = 0.36;
let rodLen = 1.25;
let isRunning = true;
let isExploded = false;
let sprayEnabled = true;
let angle = 0.6;
let wheelAngle = 0;
let turboAngle = 0;
let fuelPulsePhase = 0;
let targetCamPos = null;
let targetLookAt = null;

function buildStandaloneBrakeScene() {
  while (brakeOnlyGroup.children.length > 0) {
    brakeOnlyGroup.remove(brakeOnlyGroup.children[0]);
  }
  brakeOnlyWheels = [];
  brakeOnlyPads = [];
  brakeOnlyRotors = [];
  brakeOnlyPulseMats = [];

  const ch = selectedCar.chassis;
  const wheelR = ch.wheelOuterR * 0.92;
  const axleY = groundY + wheelR + 0.15;
  const frontX = 4.2;
  const rearX = -4.2;
  const halfZ = 3.2;

  const { roughTex: rotorRoughTex, bumpTex: rotorBumpTex } = createRotorSurfaceTextures();

  // Sahna yorug'ligi va yumshoq yer soyasi
  const brakeSpot = new THREE.SpotLight(0xe0f2fe, 3.2, 42, Math.PI / 4, 0.55, 1.2);
  brakeSpot.position.set(5.5, axleY + 7.5, 8.5);
  brakeSpot.castShadow = true;
  brakeSpot.shadow.mapSize.set(1024, 1024);
  brakeSpot.shadow.bias = -0.0004;
  brakeOnlyGroup.add(brakeSpot, brakeSpot.target);
  brakeSpot.target.position.set(0, axleY - 0.5, 0);

  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x020617,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const groundShadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), shadowMat);
  groundShadowPlane.rotation.x = -Math.PI / 2;
  groundShadowPlane.position.set(0, groundY + 0.01, 0);
  brakeOnlyGroup.add(groundShadowPlane);

  const matWheelGhost = new THREE.MeshPhysicalMaterial({
    color: 0x161d29,
    transparent: true,
    opacity: 0.24,
    roughness: 0.72,
    metalness: 0.12,
    clearcoat: 0.15,
    depthWrite: false
  });
  const matTreadGhost = new THREE.MeshPhysicalMaterial({
    color: 0x283447,
    transparent: true,
    opacity: 0.32,
    roughness: 0.84,
    metalness: 0.1,
    depthWrite: false
  });
  const matAxleShaft = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.16,
    metalness: 0.97
  });
  const matRotorSteel = new THREE.MeshPhysicalMaterial({
    color: 0xd1d9e6,
    roughness: 0.22,
    roughnessMap: rotorRoughTex,
    bumpMap: rotorBumpTex,
    bumpScale: 0.018,
    metalness: 0.96,
    clearcoat: 0.22,
    clearcoatRoughness: 0.28,
    emissive: new THREE.Color(0x000000),
    emissiveIntensity: 0
  });
  const matRotorVentCore = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.62,
    metalness: 0.86
  });
  const matCaliperBody = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    roughness: 0.22,
    metalness: 0.65,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18
  });
  const matCaliperBracket = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.38,
    metalness: 0.9
  });
  const matRubberBoot = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.85,
    metalness: 0.08
  });
  const matPadFriction = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.78,
    roughnessMap: rotorRoughTex,
    bumpMap: rotorBumpTex,
    bumpScale: 0.02,
    metalness: 0.26,
    emissive: new THREE.Color(0x000000),
    emissiveIntensity: 0
  });
  const matPadBacking = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.28,
    metalness: 0.92
  });
  const matAbsBlock = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.34,
    metalness: 0.86
  });
  const matAbsTop = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    roughness: 0.22,
    metalness: 0.68,
    clearcoat: 0.45
  });
  const matPipe = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.2,
    metalness: 0.88
  });
  const matSensorRing = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.28,
    metalness: 0.92
  });

  // Old va orqa ko'prik / o'q balkalari + stupitsa podshipniklari
  [frontX, rearX].forEach((axX) => {
    const axleBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.135, halfZ * 2 + 0.6, 28),
      matAxleShaft
    );
    axleBeam.rotation.x = Math.PI / 2;
    axleBeam.position.set(axX, axleY, 0);
    brakeOnlyGroup.add(axleBeam);

    [-halfZ, halfZ].forEach((hz) => {
      const knuckle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.26, 0.24, 24),
        matCaliperBracket
      );
      knuckle.rotation.x = Math.PI / 2;
      knuckle.position.set(axX, axleY, hz);
      brakeOnlyGroup.add(knuckle);
    });
  });

  // Markaziy ABS gidrobloki + ECU + solenoid klapanlar
  const absUnit = new THREE.Group();
  absUnit.position.set(0, axleY + 0.85, 0);

  const absBody = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.84, 1.12), matAbsBlock);
  const absEcu = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.28, 1.0), matAbsTop);
  absEcu.position.y = 0.56;
  absUnit.add(absBody, absEcu);

  [-0.48, -0.16, 0.16, 0.48].forEach((cx) => {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.25, 20), matAxleShaft);
    coil.position.set(cx, 0.79, 0);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.065, 16), matCaliperBody);
    cap.position.set(cx, 0.92, 0);
    absUnit.add(coil, cap);
  });
  brakeOnlyGroup.add(absUnit);

  const wheelCoords = [
    { x: frontX, z: halfZ, sign: 1 },
    { x: frontX, z: -halfZ, sign: -1 },
    { x: rearX, z: halfZ, sign: 1 },
    { x: rearX, z: -halfZ, sign: -1 }
  ];

  const rotorR = wheelR * 0.54;
  const innerHubR = rotorR * 0.36;
  const padGeo = createCurvedPadGeometry(innerHubR * 1.15, rotorR * 0.94, 0.68, 0.055);
  const backingGeo = createCurvedPadGeometry(innerHubR * 1.15, rotorR * 0.94, 0.7, 0.025);

  wheelCoords.forEach((wc, idx) => {
    // 1. Yarim shaffof balon + protektor bloklari
    const wheelSpin = new THREE.Group();
    wheelSpin.position.set(wc.x, axleY, wc.z);

    const tire = new THREE.Mesh(
      new THREE.TorusGeometry(wheelR * 0.78, wheelR * 0.22, 24, 56),
      matWheelGhost
    );
    wheelSpin.add(tire);

    for (let t = 0; t < 32; t++) {
      const a = (t / 32) * Math.PI * 2;
      const lug = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.075, wheelR * 0.36), matTreadGhost);
      lug.position.set(Math.cos(a) * (wheelR * 0.99), Math.sin(a) * (wheelR * 0.99), 0);
      lug.rotation.z = a + Math.PI / 2;
      wheelSpin.add(lug);
    }

    brakeOnlyGroup.add(wheelSpin);
    brakeOnlyWheels.push(wheelSpin);

    // 2. Ultra-detallashgan ventilyatsiyali, teshikli va ariqli tormoz diski
    const rotorGroup = new THREE.Group();
    rotorGroup.position.set(wc.x, axleY, wc.z);

    const rotorMat = matRotorSteel.clone();
    const outerDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(rotorR, rotorR, 0.145, 48),
      rotorMat
    );
    outerDisc.rotation.x = Math.PI / 2;
    rotorGroup.add(outerDisc);

    // Ichki shamollatish kanali va qovurg'alari (ventilation vanes)
    const ventCore = new THREE.Mesh(
      new THREE.CylinderGeometry(rotorR * 0.92, rotorR * 0.92, 0.055, 36),
      matRotorVentCore
    );
    ventCore.rotation.x = Math.PI / 2;
    rotorGroup.add(ventCore);

    for (let v = 0; v < 24; v++) {
      const va = (v / 24) * Math.PI * 2;
      const vr = (innerHubR * 1.08 + rotorR * 0.92) * 0.5;
      const vane = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, (rotorR * 0.92 - innerHubR * 1.08), 0.052),
        matAxleShaft
      );
      vane.position.set(Math.cos(va) * vr, Math.sin(va) * vr, 0);
      vane.rotation.z = va - Math.PI / 2;
      rotorGroup.add(vane);
    }

    // Shamollatish teshiklari (drilled holes)
    const holeCount = 18;
    for (let h = 0; h < holeCount; h++) {
      const ha = (h / holeCount) * Math.PI * 2;
      const hr = rotorR * 0.75;
      const hole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.165, 14),
        matRotorVentCore
      );
      hole.rotation.x = Math.PI / 2;
      hole.position.set(Math.cos(ha) * hr, Math.sin(ha) * hr, 0);
      rotorGroup.add(hole);
    }

    // Qiyshiq sovitish/tozalash ariqlari (slotted grooves)
    const slotCount = 8;
    for (let s = 0; s < slotCount; s++) {
      const sa = (s / slotCount) * Math.PI * 2;
      const sr = rotorR * 0.63;
      const slot = new THREE.Mesh(
        new THREE.BoxGeometry(0.024, rotorR * 0.24, 0.155),
        matRotorVentCore
      );
      slot.position.set(Math.cos(sa) * sr, Math.sin(sa) * sr, 0);
      slot.rotation.z = sa - Math.PI / 2 + 0.35;
      rotorGroup.add(slot);
    }

    // Stupitsa markazi va 5 ta olti qirrali bolt
    const centerBell = new THREE.Mesh(
      new THREE.CylinderGeometry(innerHubR, innerHubR, 0.21, 28),
      matCaliperBracket
    );
    centerBell.rotation.x = Math.PI / 2;
    rotorGroup.add(centerBell);

    for (let b = 0; b < 5; b++) {
      const ba = (b / 5) * Math.PI * 2;
      const bolt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.038, 0.25, 6),
        matAxleShaft
      );
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(Math.cos(ba) * (innerHubR * 0.62), Math.sin(ba) * (innerHubR * 0.62), 0);
      rotorGroup.add(bolt);
    }

    // ABS tishli halqasi
    const absRing = new THREE.Mesh(
      new THREE.TorusGeometry(innerHubR * 1.08, 0.03, 14, 36),
      matSensorRing
    );
    absRing.position.z = wc.sign * 0.115;
    rotorGroup.add(absRing);

    brakeOnlyGroup.add(rotorGroup);
    brakeOnlyRotors.push({ group: rotorGroup, mat: rotorMat });

    // 3. Support (Caliper), porshen/chang manjetlari va yoy shaklidagi kalodkalar
    const calX = wc.x + (wc.x > 0 ? -rotorR * 0.78 : rotorR * 0.78);
    const calY = axleY + rotorR * 0.28;
    const padRadius = (innerHubR * 1.15 + rotorR * 0.94) * 0.5;
    const padCenterX = wc.x + Math.cos(0.35) * padRadius * (wc.x > 0 ? -1 : 1);
    const padCenterY = axleY + Math.sin(0.35) * padRadius;

    const caliperGroup = new THREE.Group();
    caliperGroup.position.set(calX, calY, wc.z);

    const carrier = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.84, 0.24), matCaliperBracket);
    const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.36), matCaliperBody);
    caliperGroup.add(carrier, mainBlock);

    [-0.34, 0.34].forEach((by) => {
      const mountBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.32, 6), matAxleShaft);
      mountBolt.rotation.x = Math.PI / 2;
      mountBolt.position.set(0.26, by, 0);
      caliperGroup.add(mountBolt);
    });

    [-0.18, 0.18].forEach((py) => {
      const pistonCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20), matAxleShaft);
      pistonCap.rotation.x = Math.PI / 2;
      pistonCap.position.set(-0.04, py, wc.sign * 0.19);

      const dustBoot = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.018, 10, 22), matRubberBoot);
      dustBoot.position.set(-0.04, py, wc.sign * 0.175);

      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.44, 14), matAxleShaft);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(0.14, py, 0);

      caliperGroup.add(pistonCap, dustBoot, pin);
    });
    brakeOnlyGroup.add(caliperGroup);

    // Tashqi va ichki kalodkalar (ishqalanish qoplamasi + orqa metall plastina)
    const outerBaseZ = wc.z + wc.sign * 0.115;
    const innerBaseZ = wc.z - wc.sign * 0.115;
    const padFrictionMat = matPadFriction.clone();

    const outerPadGroup = new THREE.Group();
    outerPadGroup.position.set(padCenterX, padCenterY, outerBaseZ);
    const outerFriction = new THREE.Mesh(padGeo, padFrictionMat);
    const outerBack = new THREE.Mesh(backingGeo, matPadBacking);
    outerBack.position.z = wc.sign * 0.036;
    outerPadGroup.add(outerFriction, outerBack);

    const innerPadGroup = new THREE.Group();
    innerPadGroup.position.set(padCenterX, padCenterY, innerBaseZ);
    const innerFriction = new THREE.Mesh(padGeo, padFrictionMat);
    const innerBack = new THREE.Mesh(backingGeo, matPadBacking);
    innerBack.position.z = -wc.sign * 0.036;
    innerPadGroup.add(innerFriction, innerBack);

    brakeOnlyGroup.add(outerPadGroup, innerPadGroup);
    brakeOnlyPads.push({
      outerPad: outerPadGroup,
      innerPad: innerPadGroup,
      frictionMat: padFrictionMat,
      rotorMat,
      outerBaseZ,
      innerBaseZ,
      squeeze: wc.sign * 0.045,
      phase: idx * 0.9
    });

    // 4. ABS blokidan supportga ketgan tormoz trubkasi
    const pipeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(wc.x > 0 ? 0.55 : -0.55, axleY + 0.72, wc.sign * 0.35),
      new THREE.Vector3(wc.x * 0.45, axleY + 0.42, wc.z * 0.55),
      new THREE.Vector3(calX, calY + 0.32, wc.z)
    ]);
    const pipeMat = matPipe.clone();
    const pipe = new THREE.Mesh(new THREE.TubeGeometry(pipeCurve, 32, 0.035, 14, false), pipeMat);
    brakeOnlyGroup.add(pipe);
    brakeOnlyPulseMats.push(pipeMat);
  });
}

window.openGarageScreen = () => {
  brakeOnlyGroup.visible = false;
  engineGroup.visible = true;
  setActiveScreen('garageScreen');
};

window.openModulesScreen = () => {
  brakeOnlyGroup.visible = false;
  engineGroup.visible = true;
  strip5MTAndEngineModuleUI();
  const titleEl = document.getElementById('modulesCarTitle');
  const descEl = document.getElementById('modulesCarDesc');
  if (titleEl) titleEl.textContent = `${selectedCar.name} — Tizim bo‘limlari`;
  if (descEl) descEl.textContent = `${selectedCar.spec} • ${selectedCar.chassis.label}`;
  setActiveScreen('modulesScreen');
};

window.enterModule = (modKey) => {
  if (modKey === 'engine_gearbox' || !moduleMeta[modKey]) {
    modKey = 'drivetrain';
  }
  currentModule = modKey;
  const mod = moduleMeta[currentModule];
  const carNameEl = document.getElementById('hudCarName');
  const modNameEl = document.getElementById('hudModuleName');
  if (carNameEl) {
    carNameEl.textContent = `${selectedCar.name} (${selectedCar.chassis.label})`;
  }
  if (modNameEl) modNameEl.textContent = mod.title;
  setActiveScreen('sceneHud');

  ensureInfoExtraLine();
  document.getElementById('partCategory').textContent = `${selectedCar.name} • ${mod.title}`;
  document.getElementById('partTitle').textContent = mod.infoTitle;
  document.getElementById('partDesc').textContent = mod.infoDesc;

  if (currentModule === 'brakes') {
    engineGroup.visible = false;
    buildStandaloneBrakeScene();
    brakeOnlyGroup.visible = true;
    window.setBrake(true);
    document.getElementById('partExtra').textContent =
      `Tormoz: BOSILGAN • ABS: ${isAbsEnabled ? 'YOQILGAN' : "O'CHIRILGAN"} • Ultra sahna`;
    targetCamPos = new THREE.Vector3(0, 6.2, 13.5);
    targetLookAt = new THREE.Vector3(0, -1.6, 0);
  } else {
    brakeOnlyGroup.visible = false;
    engineGroup.visible = true;
    if (currentModule === 'drivetrain') {
      document.getElementById('partExtra').textContent =
        `Uzatma: ${currentGear} • Tormoz: ${isBraking ? 'Bosilgan' : 'Bo‘sh'} • Glushitel: ${selectedCar.exhaust.label}`;
      targetCamPos = new THREE.Vector3(-23.0, 5.5, 20.5);
      targetLookAt = new THREE.Vector3(-9.8, -1.85, 0.28);
    } else {
      document.getElementById('partExtra').textContent = `Transmissiya turi: ${selectedCar.gearboxType}`;
    }
  }
  document.getElementById('infoPanel').style.display = 'block';
  strip5MTAndEngineModuleUI();
};

function rebuildEngineForCar(car) {
  while (engineGroup.children.length > 0) {
    engineGroup.remove(engineGroup.children[0]);
  }
  clickableMeshes = [];
  partGroups = Object.fromEntries(Object.keys(partsData).map((k) => [k, []]));
  valves = [];
  sprayMeshes = [];
  exhaustPlumes = [];
  pistons = [];
  conrods = [];
  movableGroups = [];
  brakePads = [];
  turboImpeller = null;
  fuelLiquidMesh = null;
  fuelPumpMotorMesh = null;
  fuelPulseSphere = null;
  fuelPulseMat = null;

  const cylCount = car.cylinders === 3 ? 3 : 4;
  const ch = car.chassis;
  const pistonRadius = (car.boreMm / 75.0) * 0.49;
  const linerRadius = pistonRadius + 0.05;
  crankThrowRadius = (car.strokeMm / 90.5) * 0.36;
  rodLen = 1.25;

  xPositions = cylCount === 3 ? [-1.35, 0, 1.35] : [-1.95, -0.65, 0.65, 1.95];
  phaseOffsets = cylCount === 3
    ? [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]
    : [0, Math.PI, Math.PI, 0];

  const spanX = cylCount === 3 ? 3.9 : 5.5;
  const endEdgeX = spanX * 0.5;
  const studX = endEdgeX - 0.12;
  const camLen = spanX - 0.3;
  const camGearX = endEdgeX - 0.08;
  const timingX = endEdgeX + 0.04;
  const pumpX = endEdgeX + 0.12;
  const altX = endEdgeX + 0.45;
  const frontPulleyX = endEdgeX + 0.25;
  const flywheelX = -endEdgeX - 0.32;
  const gbBellX = -endEdgeX - 0.88;
  const gbMainX = -endEdgeX - 2.15;
  const rearX = gbMainX - ch.wheelbase;

  function registerPart(mesh, partKey, extraMeta = null) {
    mesh.userData.partKey = partKey;
    if (extraMeta) Object.assign(mesh.userData, extraMeta);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    clickableMeshes.push(mesh);
    partGroups[partKey]?.push(mesh);
  }

  function createHexBolt(x, y, z, partKey, scale = 1) {
    const g = new THREE.Group();
    const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.095 * scale, 0.095 * scale, 0.025 * scale, 12), matBoltSteel);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.068 * scale, 0.068 * scale, 0.08 * scale, 6), matBoltSteel);
    head.position.y = 0.05 * scale;
    g.add(washer, head);
    g.position.set(x, y, z);
    partGroups[partKey]?.push(washer, head);
    return g;
  }

  function createGear(radius, thickness, teethCount, material, partKey) {
    const g = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, thickness, 28), material);
    disc.rotation.z = Math.PI / 2;
    registerPart(disc, partKey);
    g.add(disc);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.42, radius * 0.42, thickness * 1.35, 18), matMachinedSteel);
    hub.rotation.z = Math.PI / 2;
    registerPart(hub, partKey);
    g.add(hub);

    const toothGeo = new THREE.BoxGeometry(thickness * 0.92, 0.072, 0.058);
    for (let i = 0; i < teethCount; i++) {
      const a = (i / teethCount) * Math.PI * 2;
      const tooth = new THREE.Mesh(toothGeo, material);
      tooth.position.set(0, Math.cos(a) * (radius + 0.024), Math.sin(a) * (radius + 0.024));
      tooth.rotation.x = -a;
      g.add(tooth);
      partGroups[partKey]?.push(tooth);
    }
    return g;
  }

  // 1. Blok
  const blockGroup = new THREE.Group();
  const outerBlock = new THREE.Mesh(new THREE.BoxGeometry(spanX, 2.3, 1.95), matAcrylic);
  registerPart(outerBlock, 'block');
  blockGroup.add(outerBlock);

  const blockLines = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(spanX, 2.3, 1.95)),
    new THREE.LineBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.4 })
  );
  blockGroup.add(blockLines);
  partGroups.block.push(blockLines);

  xPositions.forEach((x) => {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(linerRadius, linerRadius, 2.12, 32, 1, true), matSleeve);
    sleeve.position.set(x, 0.1, 0);
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.06), matSleeve);
    rib.position.set(x, 0, 0.98);
    blockGroup.add(sleeve, rib);
    partGroups.block.push(sleeve, rib);
  });

  [-studX, studX].forEach((bx) => [-0.85, 0.85].forEach((bz) => {
    const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.36, 12), matBoltSteel);
    stud.position.set(bx, 0, bz);
    blockGroup.add(stud);
    partGroups.block.push(stud);
  }));
  blockGroup.position.set(0, -0.05, 0);
  blockGroup.userData = { basePos: new THREE.Vector3(0, -0.05, 0), explodeOffset: new THREE.Vector3(0, 0, -2.5) };
  engineGroup.add(blockGroup);

  // 2. Gearbox
  const gearboxGroup = new THREE.Group();
  const gbY = -1.25;
  const inZ = -0.14;
  const outZ = 0.66;
  const centerAxisZ = 0.28;
  const gbMainW = 1.68;
  const gbMainD = 1.74;

  const gbBellHousing = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 0.95, 0.95, 28), matGearboxGlass);
  gbBellHousing.rotation.z = Math.PI / 2;
  gbBellHousing.position.set(gbBellX, gbY, 0);
  registerPart(gbBellHousing, 'gearbox');

  const gbMainCase = new THREE.Mesh(new THREE.BoxGeometry(gbMainW, 1.76, gbMainD), matGearboxGlass);
  gbMainCase.position.set(gbMainX, gbY, centerAxisZ);
  registerPart(gbMainCase, 'gearbox');

  const gbLines = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(gbMainW, 1.76, gbMainD)),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
  );
  gbLines.position.set(gbMainX, gbY, centerAxisZ);
  partGroups.gearbox.push(gbLines);
  gearboxGroup.add(gbBellHousing, gbMainCase, gbLines);

  [-0.5, 0, 0.5].forEach((dx) => {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.78, gbMainD + 0.02), matGearboxGlass);
    rib.position.set(gbMainX + dx, gbY, centerAxisZ);
    gearboxGroup.add(rib);
    partGroups.gearbox.push(rib);
  });
  [-0.78, 0.78].forEach((by) => [-0.48, 1.04].forEach((bz) => {
    gearboxGroup.add(createHexBolt(gbBellX - 0.47, gbY + by, bz, 'gearbox', 0.65));
  }));

  inputShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.62, 18), matMachinedSteel);
  inputShaft.rotation.z = Math.PI / 2;
  inputShaft.position.set(gbMainX + 0.03, gbY, inZ);
  registerPart(inputShaft, 'gearbox');

  outputShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.62, 18), matMachinedSteel);
  outputShaft.rotation.z = Math.PI / 2;
  outputShaft.position.set(gbMainX + 0.03, gbY, outZ);
  registerPart(outputShaft, 'gearbox');
  gearboxGroup.add(inputShaft, outputShaft);

  const gearSpecs = [
    { x: gbMainX + 0.61, rIn: 0.21, rOut: 0.49, tIn: 0.11, tOut: 0.13 },
    { x: gbMainX + 0.37, rIn: 0.25, rOut: 0.45, tIn: 0.11, tOut: 0.12 },
    { x: gbMainX + 0.11, rIn: 0.29, rOut: 0.41, tIn: 0.11, tOut: 0.12 },
    { x: gbMainX - 0.15, rIn: 0.33, rOut: 0.37, tIn: 0.11, tOut: 0.11 },
    { x: gbMainX - 0.41, rIn: 0.36, rOut: 0.33, tIn: 0.11, tOut: 0.11 },
    { x: gbMainX - 0.65, rIn: 0.23, rOut: 0.46, tIn: 0.12, tOut: 0.12 }
  ];

  gearPairs = gearSpecs.map((cfg, idx) => {
    const gIn = createGear(cfg.rIn, cfg.tIn, 12 + idx * 2, matDarkSteel, 'gearbox');
    gIn.position.set(cfg.x, gbY, inZ);
    const gOut = createGear(cfg.rOut, cfg.tOut, 24 - idx * 2, idx === 5 ? matMachinedSteel : matGearBronze, 'gearbox');
    gOut.position.set(cfg.x, gbY, outZ);
    gearboxGroup.add(gIn, gOut);
    return { gIn, gOut, baseX: cfg.x };
  });

  function createSynchroSleeve(baseX) {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 20), matSynchroSleeve);
    sleeve.rotation.z = Math.PI / 2;
    sleeve.position.set(baseX, gbY, outZ);
    registerPart(sleeve, 'gearbox');
    gearboxGroup.add(sleeve);
    return { mesh: sleeve, baseX };
  }

  synchros = [
    createSynchroSleeve(gbMainX + 0.49),
    createSynchroSleeve(gbMainX - 0.02),
    createSynchroSleeve(gbMainX - 0.53)
  ];

  gearboxGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(-4.2, -0.4, 0) };
  engineGroup.add(gearboxGroup);

  // 2b. Yurish qismi + Tormoz kalodkalari (moshina maketi ichida)
  const drivetrainGroup = new THREE.Group();
  const brakesGroup = new THREE.Group();
  const wheelOuterR = ch.wheelOuterR;
  const wheelInnerR = ch.wheelInnerR;
  const tireHalfW = ch.tireHalfW;
  const axleY = groundY + wheelOuterR;
  const diffZ = centerAxisZ;
  const halfTrackZ = ch.halfTrackZ;
  const frontLeftZ = centerAxisZ + halfTrackZ;
  const frontRightZ = centerAxisZ - halfTrackZ;
  const rearLeftZ = frontLeftZ;
  const rearRightZ = frontRightZ;

  function attachWheelBrakeAssembly(xHub, zHub, dirSign, sideLabel) {
    const unit = new THREE.Group();
    const rotorR = wheelInnerR * 0.64;

    const rotor = new THREE.Mesh(new THREE.CylinderGeometry(rotorR, rotorR, 0.09, 32), matBrakeRotor);
    rotor.rotation.x = Math.PI / 2;
    rotor.position.set(xHub, axleY, zHub);
    registerPart(rotor, 'brakes', { subName: `${sideLabel} tormoz diski` });

    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.54, 0.28), matBrakeCaliper);
    caliper.position.set(xHub - 0.40, axleY + 0.07, zHub + dirSign * 0.01);
    registerPart(caliper, 'brakes', { subName: `${sideLabel} tormoz supporti` });

    const padGeo = new THREE.BoxGeometry(0.24, 0.36, 0.045);
    const outerPadBaseZ = zHub + dirSign * 0.11;
    const innerPadBaseZ = zHub - dirSign * 0.11;

    const outerPad = new THREE.Mesh(padGeo, matBrakePad);
    outerPad.position.set(xHub - 0.40, axleY + 0.07, outerPadBaseZ);
    registerPart(outerPad, 'brakes', { subName: `${sideLabel} tashqi kalodka` });

    const innerPad = new THREE.Mesh(padGeo, matBrakePad);
    innerPad.position.set(xHub - 0.40, axleY + 0.07, innerPadBaseZ);
    registerPart(innerPad, 'brakes', { subName: `${sideLabel} ichki kalodka` });

    brakePads.push({
      outerPad,
      innerPad,
      outerBaseZ: outerPadBaseZ,
      innerBaseZ: innerPadBaseZ,
      squeezeDist: dirSign * 0.052
    });

    unit.add(rotor, caliper, outerPad, innerPad);
    brakesGroup.add(unit);
    return rotor;
  }

  function createUniversalYoke(xPos, flipSign) {
    const yoke = new THREE.Group();
    yoke.position.set(xPos, 0, 0);

    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 22), matCastAlum);
    boss.rotation.z = Math.PI / 2;
    registerPart(boss, 'drivetrain', { subName: 'Kardan sharnir flansi' });

    const earGeo = new THREE.BoxGeometry(0.16, 0.11, 0.48);
    [-0.18, 0.18].forEach((ey) => {
      const ear = new THREE.Mesh(earGeo, matMachinedSteel);
      ear.position.set(flipSign * 0.11, ey, 0);
      registerPart(ear, 'drivetrain', { subName: 'Kardan sharnir qulog\'i' });
      yoke.add(ear);
    });

    const crossPin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.50, 14), matBoltSteel);
    crossPin.rotation.x = Math.PI / 2;
    crossPin.position.set(flipSign * 0.11, 0, 0);
    registerPart(crossPin, 'drivetrain', { subName: 'Kardan krestovinasi' });

    yoke.add(boss, crossPin);
    return yoke;
  }

  function createRealHeavyWheel(sideLabel) {
    const wheelGroup = new THREE.Group();

    const profilePts = [
      new THREE.Vector2(wheelInnerR, -tireHalfW * 0.86),
      new THREE.Vector2(wheelInnerR + (wheelOuterR - wheelInnerR) * 0.45, -tireHalfW * 1.02),
      new THREE.Vector2(wheelOuterR - 0.07, -tireHalfW),
      new THREE.Vector2(wheelOuterR, -tireHalfW * 0.72),
      new THREE.Vector2(wheelOuterR, tireHalfW * 0.72),
      new THREE.Vector2(wheelOuterR - 0.07, tireHalfW),
      new THREE.Vector2(wheelInnerR + (wheelOuterR - wheelInnerR) * 0.45, tireHalfW * 1.02),
      new THREE.Vector2(wheelInnerR, tireHalfW * 0.86)
    ];
    const tireGeo = new THREE.LatheGeometry(profilePts, 56);
    tireGeo.rotateX(Math.PI / 2);
    const tireMesh = new THREE.Mesh(tireGeo, matTireSidewall);
    registerPart(tireMesh, 'drivetrain', { subName: `${sideLabel} katta shina (${ch.label})` });
    wheelGroup.add(tireMesh);

    [-tireHalfW * 0.92, tireHalfW * 0.92].forEach((wz) => {
      const sideRing = new THREE.Mesh(new THREE.TorusGeometry((wheelOuterR + wheelInnerR) * 0.5, 0.028, 10, 48), matTireTread);
      sideRing.position.z = wz;
      registerPart(sideRing, 'drivetrain', { subName: `${sideLabel} shina devori` });
      wheelGroup.add(sideRing);
    });

    const blockGeo = new THREE.BoxGeometry(0.22, 0.075, tireHalfW * 1.62);
    const treadCount = 48;
    for (let i = 0; i < treadCount; i++) {
      const a = (i / treadCount) * Math.PI * 2;
      const block = new THREE.Mesh(blockGeo, matTireTread);
      block.position.set(Math.cos(a) * (wheelOuterR + 0.018), Math.sin(a) * (wheelOuterR + 0.018), 0);
      block.rotation.z = a + Math.PI / 2 + (i % 2 === 0 ? 0.16 : -0.16);
      registerPart(block, 'drivetrain', { subName: `${sideLabel} protektor` });
      wheelGroup.add(block);
    }

    const rimOuterLip = new THREE.Mesh(new THREE.TorusGeometry(wheelInnerR, 0.048, 12, 44), matRimAlloy);
    rimOuterLip.position.z = tireHalfW * 0.78;
    const rimInnerLip = new THREE.Mesh(new THREE.TorusGeometry(wheelInnerR, 0.038, 12, 44), matRimAlloy);
    rimInnerLip.position.z = -tireHalfW * 0.78;
    const rimBarrelMat = matRimAlloy.clone();
    rimBarrelMat.side = THREE.DoubleSide;
    const rimBarrel = new THREE.Mesh(new THREE.CylinderGeometry(wheelInnerR - 0.015, wheelInnerR - 0.015, tireHalfW * 1.5, 40, 1, true), rimBarrelMat);
    rimBarrel.rotation.x = Math.PI / 2;
    registerPart(rimOuterLip, 'drivetrain', { subName: `${sideLabel} quyma disk` });
    registerPart(rimInnerLip, 'drivetrain', { subName: `${sideLabel} quyma disk` });
    registerPart(rimBarrel, 'drivetrain', { subName: `${sideLabel} quyma disk` });
    wheelGroup.add(rimOuterLip, rimInnerLip, rimBarrel);

    const spCount = ch.spokeCount || 5;
    for (let s = 0; s < spCount; s++) {
      const baseA = (s / spCount) * Math.PI * 2;
      [-0.085, 0.085].forEach((offA) => {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.095, wheelInnerR * 0.78, 0.078), matRimAlloy);
        const midR = wheelInnerR * 0.46;
        const ang = baseA + offA;
        spoke.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, tireHalfW * 0.34);
        spoke.rotation.z = ang - Math.PI / 2 + (offA > 0 ? -0.12 : 0.12);
        registerPart(spoke, 'drivetrain', { subName: `${sideLabel} spitsa` });
        wheelGroup.add(spoke);
      });
    }

    const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.13, 24), matMachinedSteel);
    hubCap.rotation.x = Math.PI / 2;
    hubCap.position.z = tireHalfW * 0.48;
    registerPart(hubCap, 'drivetrain', { subName: `${sideLabel} stupitsa qalpog'i` });
    wheelGroup.add(hubCap);

    const lugCount = spCount <= 4 ? 4 : 5;
    for (let b = 0; b < lugCount; b++) {
      const ba = (b / lugCount) * Math.PI * 2 + 0.26;
      const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.095, 6), matBoltSteel);
      lug.rotation.x = Math.PI / 2;
      lug.position.set(Math.cos(ba) * 0.38, Math.sin(ba) * 0.38, tireHalfW * 0.52);
      registerPart(lug, 'drivetrain', { subName: `${sideLabel} g'ildirak boltlari` });
      wheelGroup.add(lug);
    }

    return wheelGroup;
  }

  const propLen = Math.abs(gbMainX - rearX);
  const propMidX = (gbMainX + rearX) * 0.5;
  propShaft = new THREE.Group();
  propShaft.position.set(propMidX, axleY, centerAxisZ);

  const frontHalfTube = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, propLen * 0.44, 24), matMachinedSteel);
  frontHalfTube.rotation.z = Math.PI / 2;
  frontHalfTube.position.x = propLen * 0.24;
  registerPart(frontHalfTube, 'drivetrain', { subName: 'Old kardan qismi' });

  const rearHalfTube = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, propLen * 0.44, 24), matMachinedSteel);
  rearHalfTube.rotation.z = Math.PI / 2;
  rearHalfTube.position.x = -propLen * 0.24;
  registerPart(rearHalfTube, 'drivetrain', { subName: 'Orqa kardan qismi' });

  const centerSpline = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.42, 24), matBoltSteel);
  centerSpline.rotation.z = Math.PI / 2;
  registerPart(centerSpline, 'drivetrain', { subName: 'Kardan shlitsali muftasi' });

  const frontYoke = createUniversalYoke(propLen * 0.5 - 0.14, 1);
  const midYoke = createUniversalYoke(0.28, -1);
  const rearYoke = createUniversalYoke(-propLen * 0.5 + 0.14, -1);

  propShaft.add(frontHalfTube, rearHalfTube, centerSpline, frontYoke, midYoke, rearYoke);
  drivetrainGroup.add(propShaft);

  const carrierGroup = new THREE.Group();
  carrierGroup.position.set(propMidX - 0.18, axleY, centerAxisZ);

  const bearingHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 28), matCastAlum);
  bearingHousing.rotation.z = Math.PI / 2;
  registerPart(bearingHousing, 'drivetrain', { subName: 'O‘rta tayanch podshipnik korpusi' });

  const rubberMount = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.075, 14, 28), matRubberHanger);
  rubberMount.rotation.y = Math.PI / 2;
  registerPart(rubberMount, 'drivetrain', { subName: 'Kardan tayanch rezina yostiqchasi' });

  const outerCradle = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.045, 12, 28, Math.PI * 1.25), matDarkSteel);
  outerCradle.rotation.y = Math.PI / 2;
  outerCradle.rotation.x = Math.PI * 0.88;
  registerPart(outerCradle, 'drivetrain', { subName: 'Tayanch kronshteyn xomuti' });

  const topBracket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.52, 0.62), matDarkSteel);
  topBracket.position.set(0, 0.62, 0);
  registerPart(topBracket, 'drivetrain', { subName: 'Kuzovga mahkamlash kronshteyni' });

  const sideFlange = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.88), matCastAlum);
  sideFlange.position.set(0, 0.86, 0);
  registerPart(sideFlange, 'drivetrain', { subName: 'Tayanch kronshteyn plastinasi' });

  carrierGroup.add(bearingHousing, rubberMount, outerCradle, topBracket, sideFlange);
  [-0.34, 0.34].forEach((bz) => {
    carrierGroup.add(createHexBolt(0, 0.93, bz, 'drivetrain', 0.72));
  });
  drivetrainGroup.add(carrierGroup);

  const frontAxleBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, frontLeftZ - frontRightZ, 20), matMachinedSteel);
  frontAxleBeam.rotation.x = Math.PI / 2;
  frontAxleBeam.position.set(gbMainX, axleY, centerAxisZ);
  registerPart(frontAxleBeam, 'drivetrain', { subName: "Old balonlarga ulangan o'q" });
  drivetrainGroup.add(frontAxleBeam);

  const diffHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.42, 24), matCastAlum);
  diffHousing.rotation.z = Math.PI / 2;
  diffHousing.position.set(gbMainX, axleY, diffZ);
  registerPart(diffHousing, 'drivetrain', { subName: 'Differensial korpusi' });

  diffGear = createGear(0.48, 0.14, 24, matGearBronze, 'drivetrain');
  diffGear.position.set(gbMainX, axleY, diffZ);

  function createFrontWheelUnit(zHub, dirSign, sideLabel) {
    const g = new THREE.Group();
    const rotor = attachWheelBrakeAssembly(gbMainX, zHub, dirSign, sideLabel);

    const wheelSpinGroup = new THREE.Group();
    wheelSpinGroup.position.set(gbMainX, axleY, zHub + dirSign * 0.14);
    if (dirSign < 0) wheelSpinGroup.rotation.y = Math.PI;
    wheelSpinGroup.add(createRealHeavyWheel(sideLabel));

    g.add(wheelSpinGroup);
    return { group: g, hubDisc: rotor, wheelSpinGroup };
  }

  leftAxleUnit = createFrontWheelUnit(frontLeftZ, 1, 'Chap old');
  rightAxleUnit = createFrontWheelUnit(frontRightZ, -1, "O'ng old");

  const rearAxleGroup = new THREE.Group();
  rearAxleGroup.position.set(rearX, axleY, centerAxisZ);

  const rearBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, rearLeftZ - rearRightZ + 0.24, 24), matMachinedSteel);
  rearBeam.rotation.x = Math.PI / 2;
  registerPart(rearBeam, 'drivetrain', { subName: "Orqa balonlarga ulangan yarim o'qlar" });

  const diffPumpkin = new THREE.Mesh(new THREE.SphereGeometry(0.56, 26, 22), matCastAlum);
  diffPumpkin.scale.set(0.95, 1.02, 1.08);
  registerPart(diffPumpkin, 'drivetrain', { subName: 'Orqa ko‘prik reduktor korpusi' });

  const diffFlangeRing = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.12, 26), matDarkSteel);
  diffFlangeRing.rotation.z = Math.PI / 2;
  diffFlangeRing.position.x = 0.24;
  registerPart(diffFlangeRing, 'drivetrain', { subName: 'Reduktor flansi' });

  const pinionSnout = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.44, 22), matCastAlum);
  pinionSnout.rotation.z = Math.PI / 2;
  pinionSnout.position.x = 0.56;
  registerPart(pinionSnout, 'drivetrain', { subName: 'Reduktor xrustovik boyni' });

  [-0.22, 0, 0.22].forEach((rx) => {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.08, 0.12), matDarkSteel);
    rib.position.set(rx, 0, 0);
    registerPart(rib, 'drivetrain', { subName: 'Reduktor mustahkamlovchi qovurg‘asi' });
    rearAxleGroup.add(rib);
  });

  [-halfTrackZ * 0.62, halfTrackZ * 0.62].forEach((sz) => {
    const springSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.18, 22), matDarkSteel);
    springSeat.position.set(0, 0.22, sz);
    const damperEar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.12), matCastAlum);
    damperEar.position.set(-0.24, 0.16, sz);
    registerPart(springSeat, 'drivetrain', { subName: 'Orqa prujina kosasi' });
    registerPart(damperEar, 'drivetrain', { subName: 'Amortizator qulog‘i' });
    rearAxleGroup.add(springSeat, damperEar);
  });

  rearAxleGroup.add(rearBeam, diffPumpkin, diffFlangeRing, pinionSnout);
  drivetrainGroup.add(rearAxleGroup);

  attachWheelBrakeAssembly(rearX, rearLeftZ, 1, 'Chap orqa');
  attachWheelBrakeAssembly(rearX, rearRightZ, -1, "O'ng orqa");

  rearLeftWheel = new THREE.Group();
  rearLeftWheel.position.set(rearX, axleY, rearLeftZ + 0.14);
  rearLeftWheel.add(createRealHeavyWheel('Chap orqa'));

  rearRightWheel = new THREE.Group();
  rearRightWheel.position.set(rearX, axleY, rearRightZ - 0.14);
  rearRightWheel.rotation.y = Math.PI;
  rearRightWheel.add(createRealHeavyWheel("O'ng orqa"));

  drivetrainGroup.add(
    diffHousing, diffGear, leftAxleUnit.group, rightAxleUnit.group,
    rearLeftWheel, rearRightWheel
  );
  drivetrainGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(-4.2, -0.3, 0.6) };
  brakesGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(-4.2, -0.2, 1.4) };
  engineGroup.add(drivetrainGroup, brakesGroup);

  // 2c. Yarim shaffof Benzobak + Benzin nasosi
  const fuelTankGroup = new THREE.Group();
  const tankW = 1.95;
  const tankH = 0.76;
  const tankD = 1.24;
  const tankX = rearX + 2.25;
  const tankY = axleY - 0.16;
  const tankZ = 1.18;

  fuelTankGroup.position.set(tankX, tankY, tankZ);

  const tankRearShell = new THREE.Mesh(new THREE.BoxGeometry(tankW, tankH, tankD * 0.5), matTankShellSolid);
  tankRearShell.position.set(0, 0, -tankD * 0.25);
  registerPart(tankRearShell, 'fueltank', { subName: 'Benzobak korpusi' });

  const tankFrontHalfGlass = new THREE.Mesh(new THREE.BoxGeometry(tankW, tankH, tankD * 0.5), matTankGlassHalf);
  tankFrontHalfGlass.position.set(0, 0, tankD * 0.25);
  registerPart(tankFrontHalfGlass, 'fueltank', { subName: 'Yarim shaffof benzobak devori' });

  const tankOutline = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(tankW, tankH, tankD)),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
  );
  partGroups.fueltank.push(tankOutline);

  const fuelLevelH = tankH * 0.58;
  fuelLiquidMesh = new THREE.Mesh(new THREE.BoxGeometry(tankW - 0.12, fuelLevelH, tankD - 0.12), matFuelLiquid);
  fuelLiquidMesh.position.set(0, -tankH * 0.5 + fuelLevelH * 0.5 + 0.04, 0);
  registerPart(fuelLiquidMesh, 'fueltank', { subName: 'Benzobak ichidagi benzin sathi' });

  const pumpTopCap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.10, 24), matFuelPumpWhite);
  pumpTopCap.position.set(0.12, tankH * 0.5 + 0.04, 0.06);
  registerPart(pumpTopCap, 'fueltank', { subName: 'Benzin nasosi flans qopqog‘i' });

  const pumpLockRing = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.07, 24), matDarkSteel);
  pumpLockRing.position.set(0.12, tankH * 0.5 + 0.02, 0.06);
  registerPart(pumpLockRing, 'fueltank', { subName: 'Nasos mahkamlash halqasi' });

  const fillerNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.45, 18), matTankShellSolid);
  fillerNeck.rotation.z = 0.65;
  fillerNeck.position.set(tankW * 0.5 + 0.15, tankH * 0.2, 0.14);
  registerPart(fillerNeck, 'fueltank', { subName: 'Yonilg‘i quyish bo‘g‘zi' });

  const pumpAssembly = new THREE.Group();
  pumpAssembly.position.set(0.12, -0.02, 0.06);

  const pumpBasket = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.48, 22, 1, true), matFuelPumpWhite);
  pumpBasket.material = pumpBasket.material.clone();
  pumpBasket.material.side = THREE.DoubleSide;
  registerPart(pumpBasket, 'fueltank', { subName: 'Benzin nasosi stakani' });

  fuelPumpMotorMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.32, 20), matMachinedSteel);
  fuelPumpMotorMesh.position.set(0, -0.03, 0);
  registerPart(fuelPumpMotorMesh, 'fueltank', { subName: 'Benzin nasosi elektr dvigateli' });

  const strainerMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.18), matGearBronze);
  strainerMesh.position.set(0, -0.22, 0.03);
  registerPart(strainerMesh, 'fueltank', { subName: 'Pastki to‘r filtr (setka)' });

  const fuelRegulator = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.13, 16), matFuelLineBlue);
  fuelRegulator.position.set(0.13, 0.11, 0.04);
  registerPart(fuelRegulator, 'fueltank', { subName: 'Yonilg‘i bosim regulyatori' });

  [-0.18, 0.18].forEach((sx) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 10), matBoltSteel);
    rod.position.set(sx, 0.02, 0);
    const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.28, 12, 1, true), matMachinedSteel);
    spring.material = spring.material.clone();
    spring.material.side = THREE.DoubleSide;
    spring.position.set(sx, -0.04, 0);
    registerPart(rod, 'fueltank', { subName: 'Nasos yo‘naltiruvchi stoykasi' });
    registerPart(spring, 'fueltank', { subName: 'Nasos amortizator prujinasi' });
    pumpAssembly.add(rod, spring);
  });

  fuelPulseMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 });
  fuelPulseSphere = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 14), fuelPulseMat);
  fuelPulseSphere.position.set(0, -0.18, 0.05);
  pumpAssembly.add(fuelPulseSphere);
  partGroups.fueltank.push(fuelPulseSphere);

  pumpAssembly.add(pumpBasket, fuelPumpMotorMesh, strainerMesh, fuelRegulator);
  fuelTankGroup.add(tankRearShell, tankFrontHalfGlass, tankOutline, fuelLiquidMesh, pumpTopCap, pumpLockRing, fillerNeck, pumpAssembly);

  [-0.62, 0.62].forEach((bx) => {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.09, tankH + 0.06, tankD + 0.06), matDarkSteel);
    strap.position.set(bx, 0, 0);
    registerPart(strap, 'fueltank', { subName: 'Benzobak mahkamlash xomuti' });
    fuelTankGroup.add(strap);
  });

  engineGroup.add(fuelTankGroup);

  const fuelFeedCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(tankX + 0.12, tankY + tankH * 0.5 + 0.08, tankZ + 0.06),
    new THREE.Vector3(tankX + 1.3, tankY + 0.65, tankZ + 0.12),
    new THREE.Vector3(gbMainX + 0.4, -0.45, 1.32),
    new THREE.Vector3(-1.6, 0.85, 1.28),
    new THREE.Vector3(-0.4, 1.56, 1.24)
  ]);
  const fuelFeedLine = new THREE.Mesh(new THREE.TubeGeometry(fuelFeedCurve, 44, 0.038, 12, false), matFuelLineBlue);
  registerPart(fuelFeedLine, 'fueltank', { subName: 'Yonilg‘i uzatish liniyasi' });
  engineGroup.add(fuelFeedLine);

  fuelTankGroup.userData = { basePos: new THREE.Vector3(tankX, tankY, tankZ), explodeOffset: new THREE.Vector3(-1.2, 0.4, 2.5) };
  movableGroups.push(fuelTankGroup);

  // 3. Generator
  const alternatorGroup = new THREE.Group();
  const altFrontBell = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.56, 0.24, 28), matPumpAlum);
  altFrontBell.rotation.z = Math.PI / 2;
  altFrontBell.position.set(altX - 0.23, 0.52, 1.12);
  registerPart(altFrontBell, 'alternator');

  const altRearBell = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.5, 0.24, 28), matPumpAlum);
  altRearBell.rotation.z = Math.PI / 2;
  altRearBell.position.set(altX + 0.23, 0.52, 1.12);
  registerPart(altRearBell, 'alternator');

  const altCopper = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.26, 24), matCopperWinding);
  altCopper.rotation.z = Math.PI / 2;
  altCopper.position.set(altX, 0.52, 1.12);
  registerPart(altCopper, 'alternator');

  const altRectifier = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.36), matBlackPlastic);
  altRectifier.position.set(altX + 0.41, 0.64, 1.12);
  registerPart(altRectifier, 'alternator');

  const altMountEar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.34), matPumpAlum);
  altMountEar.position.set(altX - 0.23, 0.14, 1.02);
  registerPart(altMountEar, 'alternator');
  alternatorGroup.add(altFrontBell, altRearBell, altCopper, altRectifier, altMountEar);

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.08), matDarkSteel);
    fin.position.set(altX, 0.52 + Math.cos(a) * 0.53, 1.12 + Math.sin(a) * 0.53);
    fin.rotation.x = -a;
    alternatorGroup.add(fin);
    partGroups.alternator.push(fin);
  }

  altPulleyGroup = new THREE.Group();
  altPulleyGroup.position.set(altX - 0.45, 0.52, 1.12);
  const altPulleyMain = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.15, 24), matDarkSteel);
  altPulleyMain.rotation.z = Math.PI / 2;
  registerPart(altPulleyMain, 'alternator');
  altPulleyGroup.add(altPulleyMain);
  const altNut = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 6), matBoltSteel);
  altNut.rotation.z = Math.PI / 2;
  altNut.position.x = -0.09;
  altPulleyGroup.add(altNut);
  partGroups.alternator.push(altNut);
  alternatorGroup.add(altPulleyGroup);
  alternatorGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(3.4, 1.1, 2.2) };
  engineGroup.add(alternatorGroup);

  // 4. Starter
  const starterGroup = new THREE.Group();
  const stBaseX = -endEdgeX + 0.8;
  const starterMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.76, 24), matDarkSteel);
  starterMotor.rotation.z = Math.PI / 2;
  starterMotor.position.set(stBaseX - 0.77, -1.32, 0.88);
  registerPart(starterMotor, 'starter');

  const starterNose = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.28, 24), matPumpAlum);
  starterNose.rotation.z = Math.PI / 2;
  starterNose.position.set(stBaseX - 0.25, -1.32, 0.88);
  registerPart(starterNose, 'starter');

  const starterSolenoid = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.48, 20), matMachinedSteel);
  starterSolenoid.rotation.z = Math.PI / 2;
  starterSolenoid.position.set(stBaseX - 0.59, -1.03, 0.92);
  registerPart(starterSolenoid, 'starter');

  starterPinion = createGear(0.13, 0.14, 11, matMachinedSteel, 'starter');
  starterPinion.position.set(stBaseX, -1.32, 0.88);

  starterGroup.add(starterMotor, starterNose, starterSolenoid, starterPinion);
  starterGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(-3.2, -0.8, 2.1) };
  engineGroup.add(starterGroup);

  const oilFilterGroup = new THREE.Group();
  const filterCan = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.62, 24), matFilterCan);
  filterCan.rotation.x = Math.PI / 2;
  filterCan.position.set(-0.7, -1.55, 1.38);
  registerPart(filterCan, 'oilfilter');
  oilFilterGroup.add(filterCan);
  oilFilterGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0, -0.6, 2.4) };
  engineGroup.add(oilFilterGroup);

  const sensorsGroup = new THREE.Group();
  const sensorMount = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.24), matSensorBody);
  sensorMount.position.set(endEdgeX - 0.5, -1.52, 1.02);
  registerPart(sensorMount, 'sensors');
  sensorsGroup.add(sensorMount);
  sensorsGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(1.2, -0.8, 2.2) };
  engineGroup.add(sensorsGroup);

  // 5. Kallak, Raspredval + Klapanlar, GRM va Suv nasosi
  const headGroup = new THREE.Group();
  const lowerHead = new THREE.Mesh(new THREE.BoxGeometry(spanX + 0.18, 0.44, 2.12), matCastAlum);
  lowerHead.position.y = -0.14;
  registerPart(lowerHead, 'head');

  const valveCover = new THREE.Mesh(new THREE.BoxGeometry(spanX - 0.05, 0.34, 1.94), matBlackPlastic);
  valveCover.position.y = 0.33;
  registerPart(valveCover, 'head');
  headGroup.add(lowerHead, valveCover);
  headGroup.position.set(0, 1.48, 0);
  headGroup.userData = { basePos: new THREE.Vector3(0, 1.48, 0), explodeOffset: new THREE.Vector3(0, 2.3, 0) };
  engineGroup.add(headGroup);

  const valveTrainGroup = new THREE.Group();
  intakeCam = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, camLen, 18), matMachinedSteel);
  intakeCam.rotation.z = Math.PI / 2;
  intakeCam.position.set(0, 1.24, 0.44);
  registerPart(intakeCam, 'valvetrain');

  exhaustCam = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, camLen, 18), matMachinedSteel);
  exhaustCam.rotation.z = Math.PI / 2;
  exhaustCam.position.set(0, 1.24, -0.44);
  registerPart(exhaustCam, 'valvetrain');
  valveTrainGroup.add(intakeCam, exhaustCam);

  xPositions.forEach((xPos) => [-0.22, 0.22].forEach((xSub) => {
    const inLobe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.27, 0.16), matDarkSteel);
    inLobe.position.set(xPos + xSub, 1.27, 0.44);
    const exLobe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.27, 0.16), matDarkSteel);
    exLobe.position.set(xPos + xSub, 1.27, -0.44);
    valveTrainGroup.add(inLobe, exLobe);
    partGroups.valvetrain.push(inLobe, exLobe);
  }));

  camGears = [0.44, -0.44].map((gz) => {
    const gear = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 24), matDarkSteel);
    gear.rotation.z = Math.PI / 2;
    gear.position.set(camGearX, 1.24, gz);
    registerPart(gear, 'valvetrain');
    valveTrainGroup.add(gear);
    return gear;
  });

  xPositions.forEach((xPos, idx) => [-0.22, 0.22].forEach((xSub) => [0.24, -0.24].forEach((zSub, rowIdx) => {
    const vGroup = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.38, 10), matBoltSteel);
    stem.position.y = 0.12;
    registerPart(stem, 'valvetrain');
    const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.2, 10, 1, true), matDarkSteel);
    spring.position.y = 0.16;
    partGroups.valvetrain.push(spring);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14), matMachinedSteel);
    disc.position.y = -0.07;
    registerPart(disc, 'valvetrain');
    vGroup.add(stem, spring, disc);
    vGroup.position.set(xPos + xSub, 1.04, zSub);
    valveTrainGroup.add(vGroup);
    valves.push({ group: vGroup, phase: phaseOffsets[idx] + rowIdx * Math.PI * 0.5 });
  })));
  valveTrainGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0, 1.4, -1.5) };
  engineGroup.add(valveTrainGroup);

  const timingGroup = new THREE.Group();
  crankSprocket = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 20), matMachinedSteel);
  crankSprocket.rotation.z = Math.PI / 2;
  crankSprocket.position.set(timingX, -1.25, 0);
  registerPart(crankSprocket, 'timing');

  tensionerRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 18), matBoltSteel);
  tensionerRoller.rotation.z = Math.PI / 2;
  tensionerRoller.position.set(timingX, -0.35, 0.55);
  registerPart(tensionerRoller, 'timing');

  guideRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 18), matBoltSteel);
  guideRoller.rotation.z = Math.PI / 2;
  guideRoller.position.set(timingX, -0.35, -0.55);
  registerPart(guideRoller, 'timing');

  const chainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(timingX, -1.48, 0), new THREE.Vector3(timingX, -1.25, 0.24), new THREE.Vector3(timingX, -0.35, 0.70),
    new THREE.Vector3(timingX, 1.24, 0.80), new THREE.Vector3(timingX, 1.60, 0.44), new THREE.Vector3(timingX, 1.60, -0.44),
    new THREE.Vector3(timingX, 1.24, -0.80), new THREE.Vector3(timingX, -0.35, -0.70), new THREE.Vector3(timingX, -1.25, -0.24)
  ], true);
  const chainMesh = new THREE.Mesh(new THREE.TubeGeometry(chainCurve, 48, 0.045, 8, true), matChainSteel);
  registerPart(chainMesh, 'timing');
  timingGroup.add(crankSprocket, tensionerRoller, guideRoller, chainMesh);
  timingGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(2.8, 0.5, 0) };
  engineGroup.add(timingGroup);

  const pumpGroup = new THREE.Group();
  const pumpHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.34, 24), matPumpAlum);
  pumpHousing.rotation.z = Math.PI / 2;
  pumpHousing.position.set(pumpX - 0.1, -0.42, 0.72);
  registerPart(pumpHousing, 'pump');
  pumpPulleyGroup = new THREE.Group();
  pumpPulleyGroup.position.set(pumpX + 0.12, -0.42, 0.72);
  const pumpPulley = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 24), matDarkSteel);
  pumpPulley.rotation.z = Math.PI / 2;
  registerPart(pumpPulley, 'pump');
  pumpPulleyGroup.add(pumpPulley);
  pumpGroup.add(pumpHousing, pumpPulleyGroup);
  pumpGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(3.2, -0.3, 1.6) };
  engineGroup.add(pumpGroup);

  // 6. Katushka, Injektor, Kiritish, Chiqarish + GLUSHITEL TRASSASI + GAZ OQIMI + Turbina
  const coilsGroup = new THREE.Group();
  xPositions.forEach((xPos) => {
    const cUnit = new THREE.Group();
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.42, 14), matBlackPlastic);
    stalk.position.y = 0.08;
    const topBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.38), matBlackPlastic);
    topBox.position.set(0, 0.32, 0.04);
    registerPart(stalk, 'coils');
    registerPart(topBox, 'coils');
    cUnit.add(stalk, topBox);
    cUnit.position.set(xPos, 1.98, 0);
    coilsGroup.add(cUnit);
  });
  coilsGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0, 3.4, 0) };
  engineGroup.add(coilsGroup);

  const injectorGroup = new THREE.Group();
  const fuelRail = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, spanX - 0.8, 18), matFuelRail);
  fuelRail.rotation.z = Math.PI / 2;
  fuelRail.position.set(0, 1.56, 1.24);
  registerPart(fuelRail, 'injectors');
  injectorGroup.add(fuelRail);

  xPositions.forEach((xPos, idx) => {
    const injUnit = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.34, 14), matInjectorBody);
    registerPart(body, 'injectors');
    const sprayMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0 });
    const sprayCone = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 14, 1, true), sprayMat);
    sprayCone.position.y = -0.42;
    injUnit.add(body, sprayCone);
    injUnit.position.set(xPos, 1.36, 1.12);
    injUnit.rotation.x = -0.42;
    injectorGroup.add(injUnit);
    sprayMeshes.push({ mesh: sprayCone, mat: sprayMat, phase: phaseOffsets[idx] });
  });
  injectorGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0, 1.2, 2.2) };
  engineGroup.add(injectorGroup);

  const intakeGroup = new THREE.Group();
  const plenum = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, spanX - 1.0, 20), matBlackPlastic);
  plenum.rotation.z = Math.PI / 2;
  plenum.position.set(0, 0.56, 1.72);
  registerPart(plenum, 'intake');
  intakeGroup.add(plenum);

  xPositions.forEach((xPos) => {
    const runner = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(xPos, 0.65, 1.65), new THREE.Vector3(xPos, 1.05, 1.52), new THREE.Vector3(xPos, 1.25, 1.02)
    ]), 14, 0.17, 14, false), matBlackPlastic);
    registerPart(runner, 'intake');
    intakeGroup.add(runner);
  });
  intakeGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0, 0.4, 3.2) };
  engineGroup.add(intakeGroup);

  const exhaustGroup = new THREE.Group();
  const exCfg = car.exhaust;
  const exMatTip = exCfg.tipStyle === 'chrome' ? matExhaustChrome : matMachinedSteel;
  const exhaustY = axleY - 0.36;
  const sideZ = exCfg.side * 1.65;

  xPositions.forEach((xPos) => {
    const pipe = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(xPos, 1.28, -1.02), new THREE.Vector3(xPos, 1.15, -1.52),
      new THREE.Vector3(xPos * 0.45, 0.35, -1.58), new THREE.Vector3(0, -0.35, -1.48)
    ]), 18, 0.145, 12, false), matExhaustSteel);
    registerPart(pipe, 'exhaust', { subName: 'Chiqarish kollektori' });
    exhaustGroup.add(pipe);
  });

  const startPt = car.hasTurbo ? new THREE.Vector3(-0.08, -0.32, -1.78) : new THREE.Vector3(0, -0.35, -1.48);
  const catX = -2.4;
  const resX = (gbMainX + rearX) * 0.5 + 0.9;
  const splitX = rearX + 1.9;
  const endTipX = rearX - 1.75;

  const mainPipeCurve = new THREE.CatmullRomCurve3([
    startPt,
    new THREE.Vector3(-1.0, exhaustY + 0.32, -1.42),
    new THREE.Vector3(catX, exhaustY, -1.2),
    new THREE.Vector3(resX, exhaustY, -1.05),
    new THREE.Vector3(splitX, exhaustY + 0.08, exCfg.dual ? -0.9 : sideZ * 0.72),
    new THREE.Vector3(rearX + 0.1, exhaustY + 0.14, exCfg.dual ? -0.9 : sideZ)
  ]);
  const mainPipe = new THREE.Mesh(new THREE.TubeGeometry(mainPipeCurve, 40, exCfg.pipeR, 12, false), matExhaustSteel);
  registerPart(mainPipe, 'exhaust', { subName: `${car.name} glushitel trubasi` });
  exhaustGroup.add(mainPipe);

  const catCan = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.92, 20), matDarkSteel);
  catCan.rotation.z = Math.PI / 2;
  catCan.position.set(catX, exhaustY, -1.2);
  registerPart(catCan, 'exhaust', { subName: 'Katalizator' });

  const resCan = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.05, 20), matCastAlum);
  resCan.rotation.z = Math.PI / 2;
  resCan.position.set(resX, exhaustY, -1.05);
  registerPart(resCan, 'exhaust', { subName: 'O‘rta rezonator' });
  exhaustGroup.add(catCan, resCan);

  const heatShield = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.12, 20, 1, true, -Math.PI * 0.65, Math.PI * 1.3), matHeatShield);
  heatShield.material = heatShield.material.clone();
  heatShield.material.side = THREE.DoubleSide;
  heatShield.rotation.z = Math.PI / 2;
  heatShield.position.set(catX, exhaustY + 0.08, -1.2);
  registerPart(heatShield, 'exhaust', { subName: 'Issiqlik himoya qalqoni' });
  exhaustGroup.add(heatShield);

  [catX + 0.52, catX - 0.52, resX + 0.58].forEach((flX, fIdx) => {
    const flZ = fIdx === 2 ? -1.05 : -1.2;
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(exCfg.pipeR * 1.65, exCfg.pipeR * 1.65, 0.06, 18), matMachinedSteel);
    flange.rotation.z = Math.PI / 2;
    flange.position.set(flX, exhaustY, flZ);
    registerPart(flange, 'exhaust', { subName: 'Glushitel ulanish flansi' });
    exhaustGroup.add(flange);
  });

  function addExhaustHanger(hx, hy, hz) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 8), matBoltSteel);
    rod.position.set(hx, hy + 0.14, hz);
    const rubber = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.09), matRubberHanger);
    rubber.position.set(hx, hy + 0.26, hz);
    registerPart(rod, 'exhaust', { subName: 'Glushitel podveska ilgagi' });
    registerPart(rubber, 'exhaust', { subName: 'Glushitel rezina podveskasi' });
    exhaustGroup.add(rod, rubber);
  }
  addExhaustHanger(resX, exhaustY + exCfg.pipeR, -1.05);
  addExhaustHanger(rearX + 0.45, exhaustY + exCfg.mufflerR, exCfg.dual ? 1.65 : sideZ);

  function addRearMufflerBranch(zTarget, label) {
    const branchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(splitX, exhaustY + 0.08, exCfg.dual ? -0.9 : sideZ * 0.72),
      new THREE.Vector3(rearX + 0.3, exhaustY + 0.14, zTarget),
      new THREE.Vector3(endTipX + 0.45, exhaustY + 0.14, zTarget)
    ]);
    const bPipe = new THREE.Mesh(new THREE.TubeGeometry(branchCurve, 18, exCfg.pipeR * 0.92, 12, false), matExhaustSteel);
    registerPart(bPipe, 'exhaust', { subName: `${label} trubasi` });

    const muffler = new THREE.Mesh(new THREE.CylinderGeometry(exCfg.mufflerR, exCfg.mufflerR, exCfg.mufflerLen, 24), matCastAlum);
    muffler.rotation.z = Math.PI / 2;
    muffler.position.set(rearX - 0.15, exhaustY + 0.14, zTarget);
    registerPart(muffler, 'exhaust', { subName: `${label} glushitel bankasi` });

    const tipGroup = new THREE.Group();
    tipGroup.position.set(endTipX, exhaustY + 0.14, zTarget);
    tipGroup.rotation.z = exCfg.tipAngle;

    const tip = new THREE.Mesh(new THREE.CylinderGeometry(exCfg.tipR, exCfg.tipR * 0.9, 0.62, 22), exMatTip);
    tip.rotation.z = Math.PI / 2;
    registerPart(tip, 'exhaust', { subName: `${label} chiqish nasadkasi` });

    const lip = new THREE.Mesh(new THREE.TorusGeometry(exCfg.tipR * 0.96, 0.014, 10, 24), exMatTip);
    lip.rotation.y = Math.PI / 2;
    lip.position.x = -0.31;
    tipGroup.add(tip, lip);
    partGroups.exhaust.push(lip);
    exhaustGroup.add(bPipe, muffler, tipGroup);

    const plumeMat = new THREE.MeshBasicMaterial({
      color: exCfg.smokeColor,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const puffGeo = new THREE.SphereGeometry(0.11, 12, 12);
    const puffMesh = new THREE.Mesh(puffGeo, plumeMat);
    exhaustGroup.add(puffMesh);
    partGroups.exhaust.push(puffMesh);

    const dirVec = new THREE.Vector3(-Math.cos(exCfg.tipAngle), -Math.sin(exCfg.tipAngle), 0).normalize();
    const originVec = new THREE.Vector3(endTipX, exhaustY + 0.14, zTarget).addScaledVector(dirVec, 0.36);

    exhaustPlumes.push({
      mesh: puffMesh,
      mat: plumeMat,
      origin: originVec,
      dir: dirVec,
      phase: exCfg.dual && zTarget < 0 ? Math.PI : 0
    });
  }

  if (exCfg.dual) {
    addRearMufflerBranch(1.65, 'Chap');
    addRearMufflerBranch(-1.65, 'O‘ng');
  } else {
    addRearMufflerBranch(sideZ, exCfg.side > 0 ? 'Chap' : 'O‘ng');
  }

  exhaustGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0, 0.2, -3.4) };
  engineGroup.add(exhaustGroup);

  const turboBtn = document.querySelector('.part-btn[data-part="turbo"]');
  if (car.hasTurbo) {
    if (turboBtn) turboBtn.style.display = '';
    const turboGroup = new THREE.Group();
    const tx = 0.25;
    const ty = -0.15;
    const tz = -1.78;

    const turbineScroll = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.145, 16, 28), matTurbineHot);
    turbineScroll.rotation.y = Math.PI / 2;
    turbineScroll.position.set(tx - 0.16, ty, tz);
    registerPart(turbineScroll, 'turbo');

    const exhaustFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.14, 18), matExhaustSteel);
    exhaustFlange.rotation.z = Math.PI / 2;
    exhaustFlange.position.set(tx - 0.34, ty - 0.18, tz);
    registerPart(exhaustFlange, 'turbo');

    const centerCartridge = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.28, 20), matMachinedSteel);
    centerCartridge.rotation.z = Math.PI / 2;
    centerCartridge.position.set(tx + 0.02, ty, tz);
    registerPart(centerCartridge, 'turbo');

    const oilFeedLine = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(tx + 0.02, ty + 0.15, tz),
      new THREE.Vector3(tx + 0.02, ty + 0.55, tz + 0.15),
      new THREE.Vector3(tx, 1.15, -1.05)
    ]), 16, 0.025, 8, false), matBoltSteel);
    registerPart(oilFeedLine, 'turbo');

    const compressorScroll = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.14, 16, 28), matCastAlum);
    compressorScroll.rotation.y = Math.PI / 2;
    compressorScroll.position.set(tx + 0.22, ty, tz);
    registerPart(compressorScroll, 'turbo');

    const inletSnout = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 0.26, 22), matPumpAlum);
    inletSnout.rotation.z = Math.PI / 2;
    inletSnout.position.set(tx + 0.42, ty, tz);
    registerPart(inletSnout, 'turbo');

    const boostOutlet = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.24, 18), matPumpAlum);
    boostOutlet.position.set(tx + 0.22, ty + 0.42, tz);
    registerPart(boostOutlet, 'turbo');

    const actuatorCan = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 18), matDarkSteel);
    actuatorCan.rotation.z = Math.PI / 2;
    actuatorCan.position.set(tx + 0.05, ty + 0.36, tz + 0.24);
    registerPart(actuatorCan, 'turbo');

    const actuatorRod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.32, 10), matBoltSteel);
    actuatorRod.rotation.z = Math.PI / 2;
    actuatorRod.position.set(tx - 0.14, ty + 0.34, tz + 0.2);
    registerPart(actuatorRod, 'turbo');

    turboImpeller = new THREE.Group();
    turboImpeller.position.set(tx + 0.28, ty, tz);
    const hub = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.18, 16), matMachinedSteel);
    hub.rotation.z = -Math.PI / 2;
    registerPart(hub, 'turbo');
    turboImpeller.add(hub);

    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.024), matMachinedSteel);
      blade.position.set(0.01, Math.cos(a) * 0.13, Math.sin(a) * 0.13);
      blade.rotation.x = -a;
      blade.rotation.z = 0.42;
      turboImpeller.add(blade);
      partGroups.turbo.push(blade);
    }

    turboGroup.add(
      turbineScroll, exhaustFlange, centerCartridge, oilFeedLine,
      compressorScroll, inletSnout, boostOutlet, actuatorCan, actuatorRod, turboImpeller
    );
    turboGroup.userData = { basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0.4, 0.3, -4.4) };
    engineGroup.add(turboGroup);
    movableGroups.push(turboGroup);
  } else if (turboBtn) {
    turboBtn.style.display = 'none';
  }

  // 7. Tirsakli val, Maxovik, Poddon, Porshen va Shatunlar
  crankGroup = new THREE.Group();
  const coreShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, spanX + 0.4, 24), matMachinedSteel);
  coreShaft.rotation.z = Math.PI / 2;
  registerPart(coreShaft, 'crankshaft');
  crankGroup.add(coreShaft);

  const mainJournals = cylCount === 3
    ? [-endEdgeX + 0.15, -0.68, 0.68, endEdgeX - 0.15]
    : [-2.75, -1.3, 0, 1.3, 2.75];

  mainJournals.forEach((jx) => {
    const journal = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.42, 24), matBoltSteel);
    journal.rotation.z = Math.PI / 2;
    journal.position.x = jx;
    registerPart(journal, 'crankshaft');
    crankGroup.add(journal);
  });

  const frontPulley = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.24, 28), matBlackPlastic);
  frontPulley.rotation.z = Math.PI / 2;
  frontPulley.position.x = frontPulleyX;
  registerPart(frontPulley, 'crankshaft');
  crankGroup.add(frontPulley);

  xPositions.forEach((x, idx) => {
    const pinAngle = -phaseOffsets[idx];
    const dirY = Math.cos(pinAngle);
    const dirZ = Math.sin(pinAngle);

    [-0.24, 0.24].forEach((offset) => {
      const cheek = new THREE.Group();
      cheek.position.set(x + offset, 0, 0);

      const web = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.62, 0.48), matDarkSteel);
      web.position.set(0, dirY * 0.18, dirZ * 0.18);

      const cw = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, 0.78), matDarkSteel);
      cw.position.set(0, -dirY * 0.34, -dirZ * 0.34);

      const cwArc = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.14, 24, 1, false, 0, Math.PI), matDarkSteel);
      cwArc.rotation.z = Math.PI / 2;
      cwArc.rotation.x = pinAngle + Math.PI;
      cwArc.position.set(0, -dirY * 0.22, -dirZ * 0.22);

      registerPart(web, 'crankshaft');
      registerPart(cw, 'crankshaft');
      registerPart(cwArc, 'crankshaft');
      cheek.add(web, cw, cwArc);
      crankGroup.add(cheek);
    });

    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.42, 20), matMachinedSteel);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(x, dirY * crankThrowRadius, dirZ * crankThrowRadius);
    registerPart(pin, 'crankshaft');
    crankGroup.add(pin);
  });

  const flywheelGroup = new THREE.Group();
  const flywheelDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.18, 32), matDarkSteel);
  flywheelDisc.rotation.z = Math.PI / 2;
  const flywheelRim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.055, 10, 32), matBoltSteel);
  flywheelRim.rotation.y = Math.PI / 2;
  registerPart(flywheelDisc, 'flywheel');
  registerPart(flywheelRim, 'flywheel');
  flywheelGroup.add(flywheelDisc, flywheelRim);
  flywheelGroup.position.set(flywheelX, 0, 0);
  crankGroup.add(flywheelGroup);
  crankGroup.position.set(0, -1.25, 0);
  crankGroup.userData = { basePos: new THREE.Vector3(0, -1.25, 0), explodeOffset: new THREE.Vector3(0, -1.2, 0) };
  engineGroup.add(crankGroup);

  const sumpGroup = new THREE.Group();
  const sumpTray = new THREE.Mesh(new THREE.BoxGeometry(spanX - 0.15, 0.34, 1.82), matCastAlum);
  registerPart(sumpTray, 'sump');
  sumpGroup.add(sumpTray);
  sumpGroup.position.set(0, -2.36, 0);
  sumpGroup.userData = { basePos: new THREE.Vector3(0, -2.36, 0), explodeOffset: new THREE.Vector3(0, -2.2, 0) };
  engineGroup.add(sumpGroup);

  xPositions.forEach((xPos, idx) => {
    const pGroup = new THREE.Group();
    const pistonIndex = idx + 1;
    const pBody = new THREE.Mesh(new THREE.CylinderGeometry(pistonRadius, pistonRadius, 0.62, 32), matMachinedSteel);
    registerPart(pBody, 'piston', { pistonIndex });
    pGroup.add(pBody);

    const crownRim = new THREE.Mesh(new THREE.TorusGeometry(pistonRadius * 0.92, 0.025, 8, 32), matDarkSteel);
    crownRim.rotation.x = Math.PI / 2;
    crownRim.position.y = 0.31;
    pGroup.add(crownRim);
    partGroups.piston.push(crownRim);
    crownRim.userData.partKey = 'piston';
    crownRim.userData.pistonIndex = pistonIndex;
    clickableMeshes.push(crownRim);

    [0.22, 0.14, 0.06].forEach((ry) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(pistonRadius + 0.005, 0.015, 8, 32), matDarkSteel);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      pGroup.add(ring);
      partGroups.piston.push(ring);
      ring.userData.partKey = 'piston';
      ring.userData.pistonIndex = pistonIndex;
      clickableMeshes.push(ring);
    });

    pGroup.position.set(xPos, 0.45, 0);
    pGroup.userData = { phase: phaseOffsets[idx], pistonIndex };
    engineGroup.add(pGroup);
    pistons.push(pGroup);

    const cGroup = new THREE.Group();
    const rodBeam = new THREE.Mesh(new THREE.BoxGeometry(0.14, rodLen, 0.16), matDarkSteel);
    const bigEnd = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.24, 20), matMachinedSteel);
    bigEnd.rotation.z = Math.PI / 2;
    bigEnd.position.y = -0.6;
    registerPart(rodBeam, 'conrod');
    registerPart(bigEnd, 'conrod');
    cGroup.add(rodBeam, bigEnd, createHexBolt(0, -0.6, -0.24, 'conrod', 0.65), createHexBolt(0, -0.6, 0.24, 'conrod', 0.65));
    cGroup.position.set(xPos, -0.45, 0);
    cGroup.userData = { phase: phaseOffsets[idx] };
    engineGroup.add(cGroup);
    conrods.push(cGroup);
  });

  movableGroups.push(
    blockGroup, gearboxGroup, drivetrainGroup, brakesGroup, alternatorGroup, starterGroup,
    oilFilterGroup, sensorsGroup, headGroup, valveTrainGroup, timingGroup, pumpGroup,
    coilsGroup, injectorGroup, intakeGroup, exhaustGroup, crankGroup, sumpGroup
  );
}

strip5MTAndEngineModuleUI();
ensureTurboButton();
ensureFuelTankButton();
ensureBrakeControls();
updateBrakeButtonUI();
ensureInfoExtraLine();
renderCarGrid();
rebuildEngineForCar(selectedCar);
strip5MTAndEngineModuleUI();

function focusCameraOnPart(key, pistonIndex = null) {
  const info = partsData[key];
  if (!info) return;
  if (key === 'piston' && pistonIndex !== null && xPositions[pistonIndex - 1] !== undefined) {
    const px = xPositions[pistonIndex - 1];
    targetCamPos = new THREE.Vector3(px + 2.5, 1.35, 3.8);
    targetLookAt = new THREE.Vector3(px, 0.25, 0);
    return;
  }
  targetCamPos = new THREE.Vector3(...info.focusPos);
  targetLookAt = new THREE.Vector3(...info.focusTarget);
}

function applyPartHighlight(partKey) {
  Object.entries(partGroups).forEach(([key, meshes]) => {
    const active = partKey === 'all' || key === partKey;
    meshes.forEach((m) => {
      if (!m.material) return;
      if (m.material.transparent) {
        const baseOp = key === 'block' ? 0.16 : key === 'gearbox' ? 0.15 : 1;
        m.material.opacity = active ? baseOp : Math.min(baseOp, 0.05);
      } else {
        m.material.transparent = !active;
        m.material.opacity = active ? 1 : 0.12;
      }
    });
  });
}

function showPartInfo(key, pistonIndex = null, subName = null) {
  const info = partsData[key];
  if (!info) return;
  ensureInfoExtraLine();
  const dimInfo = `${selectedCar.boreMm}×${selectedCar.strokeMm} mm`;

  if (key === 'piston') {
    const pNum = pistonIndex ? `#${pistonIndex}-porshen` : `${selectedCar.cylinders} ta porshen`;
    document.getElementById('partTitle').textContent = `${selectedCar.name} — ${pNum}`;
    document.getElementById('partCategory').textContent = `${info.category} • Diametr: ${selectedCar.boreMm} mm • Yurish: ${selectedCar.strokeMm} mm`;
    document.getElementById('partDesc').textContent = info.desc;
    document.getElementById('partExtra').textContent =
      `Jami porshenlar: ${selectedCar.cylinders} dona • Halqalar: 3 ta • Holat: ${isRunning ? 'Ishlayapti' : "To'xtagan"}`;
  } else if (key === 'brakes') {
    const titleLabel = subName ? `${info.title} (${subName})` : info.title;
    document.getElementById('partTitle').textContent = `${selectedCar.name} — ${titleLabel}`;
    document.getElementById('partCategory').textContent = `${info.category} • Kalodka + ABS`;
    document.getElementById('partDesc').textContent = info.desc;
    document.getElementById('partExtra').textContent =
      `Tormoz: ${isBraking ? 'BOSILGAN (kalodkalar qisilgan)' : 'BO‘SH'} • ABS: ${isAbsEnabled ? 'YOQILGAN' : "O'CHIRILGAN"} • Ultra sahna`;
  } else if (key === 'fueltank') {
    const titleLabel = subName ? `${info.title} (${subName})` : info.title;
    document.getElementById('partTitle').textContent = `${selectedCar.name} — ${titleLabel}`;
    document.getElementById('partCategory').textContent = `${info.category} • Yarim shaffof korpus + Nasos`;
    document.getElementById('partDesc').textContent = info.desc;
    document.getElementById('partExtra').textContent =
      `Nasos holati: ${isRunning ? 'Benzin haydayapti' : "To'xtagan"} • Baza: ${selectedCar.chassis.wheelbase}`;
  } else if (key === 'exhaust') {
    const titleLabel = subName ? `${info.title} (${subName})` : info.title;
    document.getElementById('partTitle').textContent = `${selectedCar.name} — ${titleLabel}`;
    document.getElementById('partCategory').textContent = `${info.category} • Alohida trassa`;
    document.getElementById('partDesc').textContent = info.desc;
    document.getElementById('partExtra').textContent = `Trassa turi: ${selectedCar.exhaust.label}`;
  } else if (key === 'gearbox') {
    document.getElementById('partTitle').textContent = `${selectedCar.name} — ${info.title}`;
    document.getElementById('partCategory').textContent = `${info.category} • ${selectedCar.gearboxType} • ${dimInfo}`;
    document.getElementById('partDesc').textContent = `${info.desc} Hozir: ${gearRatios[currentGear].label}.`;
    document.getElementById('partExtra').textContent =
      `Uzatmalar qutisi: ${selectedCar.gearboxType} • Kirish val: ${isRunning ? 'Aylanmoqda' : "To'xtagan"} • Chiqish koeffitsiyenti: ${gearRatios[currentGear].factor}x`;
  } else if (key === 'drivetrain') {
    const titleLabel = subName ? `${info.title} (${subName})` : info.title;
    const dirText = isBraking
      ? 'Tormoz bosilgan (g‘ildirak tormozlanmoqda)'
      : currentGear === 'N' ? 'Neytral (harakatsiz)' : currentGear === 'R' ? 'Orqaga yurish' : 'Oldinga yurish';
    document.getElementById('partTitle').textContent = `${selectedCar.name} — ${titleLabel}`;
    document.getElementById('partCategory').textContent = `${info.category} • ${selectedCar.chassis.label}`;
    document.getElementById('partDesc').textContent = info.desc;
    document.getElementById('partExtra').textContent =
      `Holat: ${dirText} • Glushitel: ${selectedCar.exhaust.label}`;
  } else {
    document.getElementById('partTitle').textContent = `${selectedCar.name} — ${info.title}`;
    document.getElementById('partCategory').textContent = `${info.category} • ${selectedCar.cylinders} porshen • ${dimInfo}`;
    document.getElementById('partDesc').textContent = info.desc;
    document.getElementById('partExtra').textContent = `Dvigatel razmeri: ${dimInfo} • Shassi: ${selectedCar.chassis.label}`;
  }

  document.getElementById('infoPanel').style.display = 'block';
  strip5MTAndEngineModuleUI();
}

window.setBrake = (state) => {
  isBraking = Boolean(state);
  updateBrakeButtonUI();
  if (currentModule === 'brakes') {
    showPartInfo('brakes');
  }
};

window.toggleBrake = () => {
  window.setBrake(!isBraking);
};

window.setGear = (gear) => {
  if (!gearRatios[gear]) return;
  currentGear = gear;
  document.querySelectorAll('.gear-btn').forEach((b) => b.classList.toggle('active', b.dataset.gear === gear));
  showPartInfo(currentModule === 'drivetrain' ? 'drivetrain' : 'gearbox');
};

window.selectPart = (partKey) => {
  document.querySelectorAll('.part-btn').forEach((b) => b.classList.toggle('active', b.dataset.part === partKey));
  if (partKey === 'brakes') {
    window.enterModule('brakes');
    return;
  }
  brakeOnlyGroup.visible = false;
  engineGroup.visible = true;
  applyPartHighlight(partKey);
  if (partKey === 'all') {
    window.closeInfo();
    targetCamPos = defaultCamPos.clone();
    targetLookAt = defaultTarget.clone();
  } else {
    showPartInfo(partKey);
    focusCameraOnPart(partKey);
  }
};

window.toggleEngine = () => {
  isRunning = !isRunning;
  const btn = document.getElementById('btnRun');
  if (btn) {
    btn.textContent = isRunning ? "⏸ Motorni to'xtatish" : "▶️ Motorni yoqish";
    btn.classList.toggle('active', isRunning);
  }
};

window.toggleExplode = () => {
  isExploded = !isExploded;
  const btn = document.getElementById('btnExplode');
  if (btn) {
    btn.textContent = isExploded ? "🧩 Qismlarni yig'ish" : "💥 Qismlarga ajratish";
    btn.classList.toggle('active', isExploded);
  }
};

window.toggleSpray = () => {
  sprayEnabled = !sprayEnabled;
  document.getElementById('btnInject')?.classList.toggle('active', sprayEnabled);
};

window.toggleSpark = () => window.toggleSpray();

window.resetView = () => {
  brakeOnlyGroup.visible = false;
  engineGroup.visible = true;
  targetCamPos = defaultCamPos.clone();
  targetLookAt = defaultTarget.clone();
  isExploded = false;
  const btn = document.getElementById('btnExplode');
  if (btn) {
    btn.textContent = "💥 Qismlarga ajratish";
    btn.classList.remove('active');
  }
  window.selectPart('all');
};

window.closeInfo = () => {
  document.getElementById('infoPanel').style.display = 'none';
};

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('pointerdown', (event) => {
  if (!document.getElementById('sceneHud')?.classList.contains('active')) return;
  if (event.target.tagName === 'BUTTON') return;
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const hitObj = raycaster.intersectObjects(clickableMeshes)[0]?.object;
  const hitKey = hitObj?.userData?.partKey;
  if (hitKey) {
    const pIdx = hitObj?.userData?.pistonIndex || null;
    const subName = hitObj?.userData?.subName || null;
    showPartInfo(hitKey, pIdx, subName);
    focusCameraOnPart(hitKey, pIdx);
  }
});

controls.addEventListener('start', () => {
  targetCamPos = targetLookAt = null;
});

function animate() {
  requestAnimationFrame(animate);

  const gearCfg = gearRatios[currentGear];
  if (isRunning) {
    angle += 0.06;
    turboAngle += selectedCar.hasTurbo ? 0.28 : 0;
    fuelPulsePhase += 0.14;
  }

  const targetWheelSpeed = isBraking ? 0 : 0.06 * gearCfg.factor * 0.45;
  const speedLerp = isBraking ? 0.14 : 0.06;
  wheelSpeed += (targetWheelSpeed - wheelSpeed) * speedLerp;
  if (Math.abs(wheelSpeed) < 0.0002 && isBraking) {
    wheelSpeed = 0;
  }
  wheelAngle += wheelSpeed;

  const clampFactor = isBraking ? 1 : 0;
  brakePads.forEach((pad) => {
    const targetOuterZ = pad.outerBaseZ - pad.squeezeDist * clampFactor;
    const targetInnerZ = pad.innerBaseZ + pad.squeezeDist * clampFactor;
    pad.outerPad.position.z += (targetOuterZ - pad.outerPad.position.z) * 0.22;
    pad.innerPad.position.z += (targetInnerZ - pad.innerPad.position.z) * 0.22;
  });

  if (currentModule === 'brakes' && brakeOnlyGroup.visible) {
    brakeOnlyPulsePhase += isBraking ? 0.36 : 0.05;
    const targetSpd = isBraking ? (isAbsEnabled ? 0.012 : 0) : 0.045;

    brakeOnlyWheels.forEach((w, idx) => {
      w.rotation.z += targetSpd;
      brakeOnlyRotors[idx].group.rotation.z -= targetSpd;
    });

    brakeOnlyPads.forEach((pad, idx) => {
      const clamp = isBraking
        ? (isAbsEnabled ? 0.65 + 0.35 * Math.sin(brakeOnlyPulsePhase + pad.phase) : 1)
        : 0;
      pad.outerPad.position.z += (pad.outerBaseZ - pad.squeeze * clamp - pad.outerPad.position.z) * 0.3;
      pad.innerPad.position.z += (pad.innerBaseZ + pad.squeeze * clamp - pad.innerPad.position.z) * 0.3;

      if (pad.frictionMat) {
        pad.frictionMat.emissive?.setHex(isBraking ? 0x5c1111 : 0x000000);
        pad.frictionMat.emissiveIntensity = isBraking ? 0.42 * clamp : 0;
      }
      if (pad.rotorMat) {
        pad.rotorMat.emissive?.setHex(isBraking ? 0x3b0d0d : 0x000000);
        pad.rotorMat.emissiveIntensity = isBraking ? 0.22 * clamp : 0;
      }

      const pMat = brakeOnlyPulseMats[idx];
      if (pMat) {
        pMat.color.setHex(isBraking && isAbsEnabled && clamp > 0.8 ? 0xef4444 : 0x38bdf8);
      }
    });
  }

  if (targetCamPos && targetLookAt) {
    camera.position.lerp(targetCamPos, 0.08);
    controls.target.lerp(targetLookAt, 0.08);
    if (camera.position.distanceTo(targetCamPos) < 0.03 && controls.target.distanceTo(targetLookAt) < 0.03) {
      targetCamPos = targetLookAt = null;
    }
  }

  crankGroup.rotation.x = angle;
  crankSprocket.rotation.x = angle;
  if (turboImpeller) turboImpeller.rotation.x = turboAngle;
  intakeCam.rotation.x = exhaustCam.rotation.x = angle * 0.5;
  camGears.forEach((g) => (g.rotation.x = angle * 0.5));
  tensionerRoller.rotation.x = guideRoller.rotation.x = -angle * 1.4;
  pumpPulleyGroup.rotation.x = angle * 1.2;
  altPulleyGroup.rotation.x = angle * 2.1;
  starterPinion.rotation.x = angle * 1.8;

  const simOutputAngle = wheelAngle / 0.45;
  inputShaft.rotation.x = angle;
  outputShaft.rotation.x = simOutputAngle;
  gearPairs.forEach((pair, idx) => {
    pair.gIn.rotation.x = angle;
    const isActivePair = gearCfg.activeIndex === idx;
    pair.gOut.rotation.x = isActivePair ? simOutputAngle : 0;
    pair.gOut.position.x = pair.baseX + (isExploded ? -0.35 : 0);
  });

  const synchroTargets = [
    currentGear === '1' ? 0.08 : currentGear === '2' ? -0.08 : 0,
    currentGear === '3' ? 0.09 : currentGear === '4' ? -0.09 : 0,
    currentGear === '5' ? 0.08 : currentGear === 'R' ? -0.08 : 0
  ];
  synchros.forEach((s, idx) => {
    s.mesh.position.x += (s.baseX + synchroTargets[idx] - s.mesh.position.x) * 0.2;
  });

  diffGear.rotation.x = wheelAngle;
  propShaft.rotation.x = wheelAngle * (0.65 / 0.45);
  leftAxleUnit.hubDisc.rotation.y = wheelAngle;
  rightAxleUnit.hubDisc.rotation.y = -wheelAngle;
  leftAxleUnit.wheelSpinGroup.rotation.z = wheelAngle;
  rightAxleUnit.wheelSpinGroup.rotation.z = wheelAngle;
  rearLeftWheel.rotation.z = wheelAngle;
  rearRightWheel.rotation.z = wheelAngle;

  if (fuelLiquidMesh) {
    fuelLiquidMesh.rotation.z = isRunning ? Math.sin(angle * 0.7) * 0.025 : 0;
  }
  if (fuelPumpMotorMesh) {
    fuelPumpMotorMesh.rotation.y += isRunning ? 0.35 : 0;
  }
  if (fuelPulseSphere && fuelPulseMat) {
    if (isRunning) {
      const pCycle = (fuelPulsePhase % (Math.PI * 2)) / (Math.PI * 2);
      fuelPulseSphere.position.y = -0.22 + pCycle * 0.38;
      fuelPulseMat.opacity = Math.sin(pCycle * Math.PI) * 0.85;
    } else {
      fuelPulseMat.opacity = Math.max(0, fuelPulseMat.opacity - 0.1);
    }
  }

  const explodeFactor = isExploded ? 1 : 0;
  movableGroups.forEach((obj) => {
    obj.position.lerp(obj.userData.basePos.clone().addScaledVector(obj.userData.explodeOffset, explodeFactor), 0.08);
  });

  valves.forEach((v) => {
    v.group.position.y = 1.04 - Math.max(0, Math.sin(angle * 0.5 + v.phase)) * 0.11;
  });

  sprayMeshes.forEach((sp) => {
    if (!sprayEnabled || !isRunning) {
      sp.mat.opacity = Math.max(0, sp.mat.opacity - 0.18);
      return;
    }
    const wave = Math.sin(angle * 0.5 + sp.phase);
    if (wave > 0.72) {
      sp.mat.opacity = (wave - 0.72) * 2.5;
      const sc = 0.85 + (wave - 0.72) * 1.2;
      sp.mesh.scale.set(sc, sc, sc);
    } else {
      sp.mat.opacity = Math.max(0, sp.mat.opacity - 0.18);
    }
  });

  const loadBoost = currentGear === 'N' ? 0.65 : 1 + Math.abs(gearCfg.factor) * 0.65;
  exhaustPlumes.forEach((pl) => {
    if (!isRunning) {
      pl.mat.opacity = Math.max(0, pl.mat.opacity - 0.04);
      return;
    }
    const cycle = ((angle * 0.45 + pl.phase) % (Math.PI * 2)) / (Math.PI * 2);
    const dist = cycle * 1.65 * loadBoost;
    pl.mesh.position.copy(pl.origin).addScaledVector(pl.dir, dist);
    pl.mesh.position.y += cycle * 0.28;
    const grow = 0.75 + cycle * 2.1 * Math.min(1.4, loadBoost);
    pl.mesh.scale.set(grow, grow, grow);
    pl.mat.opacity = Math.sin(cycle * Math.PI) * 0.22 * Math.min(1.3, loadBoost);
  });

  pistons.forEach((p, idx) => {
    const theta = angle + p.userData.phase;
    const pinY = crankThrowRadius * Math.cos(theta);
    const pinZ = crankThrowRadius * Math.sin(theta);
    const wristY = pinY + Math.sqrt(Math.max(0.01, rodLen * rodLen - pinZ * pinZ));

    p.position.y += (-1.25 + wristY + 0.1 + (isExploded ? 0.95 : 0) - p.position.y) * 0.25;

    const c = conrods[idx];
    c.position.y += (-1.25 + (pinY + wristY) * 0.5 - (isExploded ? 0.45 : 0) - c.position.y) * 0.25;
    c.position.z = isExploded ? 0 : pinZ * 0.5;
    c.rotation.x = isExploded ? 0 : -Math.atan2(pinZ, wristY - pinY);
  });

  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();