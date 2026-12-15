// Materiais do estádio. Texturas geradas uma vez ou na troca de cenário.
import * as THREE from 'three';
import { CONFIG } from './config.js';

const { COLS, ROWS } = CONFIG;

export function texture(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function grain(g, strength) {
  const img = g.getImageData(0, 0, g.canvas.width, g.canvas.height);
  const data = img.data;
  for (let i = 0; i < data.length; i += 4) {
    const d = (Math.random() - .5) * strength;
    data[i] += d;
    data[i + 1] += d;
    data[i + 2] += d;
  }
  g.putImageData(img, 0, 0);
}

export function drawPitch(canvas, theme, walls) {
  const g = canvas.getContext('2d');
  const px = canvas.width / COLS;
  const grass = theme.hazard === 'mud';
  g.save();
  g.scale(px, px);
  for (let x = 0; x < COLS; x++) {
    for (let z = 0; z < ROWS; z++) {
      g.fillStyle = theme.floor[grass ? x % 2 : (x + z) % 2];
      g.fillRect(x, z, 1, 1);
    }
  }
  if (grass) {
    g.strokeStyle = '#fffde2b5';
    g.lineWidth = .045;
    g.strokeRect(1.18, 1.18, COLS - 2.36, ROWS - 2.36);
    g.beginPath();
    g.moveTo(COLS / 2, 1.18);
    g.lineTo(COLS / 2, ROWS - 1.18);
    g.stroke();
    g.beginPath();
    g.arc(COLS / 2, ROWS / 2, 2.08, 0, Math.PI * 2);
    g.stroke();
    for (const x of [1.18, COLS - 3.58]) {
      g.strokeRect(x, ROWS / 2 - 2.6, 2.4, 5.2);
    }
    g.fillStyle = '#fffde2b5';
    for (const x of [2.9, COLS / 2, COLS - 2.9]) {
      g.beginPath();
      g.arc(x, ROWS / 2, .09, 0, Math.PI * 2);
      g.fill();
    }
    for (let i = 0; i < 46000; i++) {
      g.fillStyle = i % 2 ? '#dafa9038' : '#06241142';
      g.fillRect(Math.random() * COLS, Math.random() * ROWS, .023, .06);
    }
  }
  const shade = g.createRadialGradient(COLS/2, ROWS/2, 3, COLS/2, ROWS/2, 9);
  shade.addColorStop(0, 'transparent');
  shade.addColorStop(1, '#03102080');
  g.fillStyle = shade;
  g.fillRect(0, 0, COLS, ROWS);
  // Oclusão de contato das paredes fixas.
  g.shadowColor = '#000c';
  g.shadowBlur = px * .29;
  g.fillStyle = '#07101b';
  for (const {col, row} of walls) g.fillRect(col + .06, row + .06, .88, .88);
  g.restore();
  grain(g, grass ? 62 : 23);
}

function bolts(g) {
  for (const x of [14, 114]) for (const y of [14, 114]) {
    g.fillStyle = '#161719';
    g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#b6b0a5';
    g.fillRect(x - 3, y - 4, 6, 6);
    g.fillStyle = '#fff';
    g.fillRect(x - 3, y - 4, 6, 2);
  }
}

export function steel(g) {
  const mat = g.createLinearGradient(0, 0, 64, 128);
  mat.addColorStop(0, '#fff');
  mat.addColorStop(1, '#999');
  g.fillStyle = mat;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#444';
  g.lineWidth = 3;
  g.strokeRect(5, 5, 118, 118);
  for (const x of [3, 102]) for (const y of [3, 102]) {
    g.fillStyle = '#fff';
    g.fillRect(x, y, 23, 23);
  }
  bolts(g);
  grain(g, 50);
}

export function drawCrate(canvas, [wood, frame, light]) {
  const g = canvas.getContext('2d');
  g.save();
  g.fillStyle = wood;
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 128; i++) {
    g.fillStyle = i % 22 < 2 ? '#230900aa' : i % 22 === 2 ? light : '#22090024';
    g.fillRect(i, 0, 1, 128);
  }
  for (let i = 0; i < 250; i++) {
    g.fillStyle = i % 2 ? '#16060026' : '#ffffaa22';
    g.fillRect(Math.random() * 128, Math.random() * 128, 1, Math.random() * 70);
  }
  g.translate(64, 64);
  function beam(y) {
    g.fillStyle = '#1a08057a'; g.fillRect(-94, y + 4, 188, 18);
    g.fillStyle = frame; g.fillRect(-94, y, 188, 16);
    g.fillStyle = light; g.fillRect(-94, y, 188, 3);
    g.fillStyle = '#541c057a'; g.fillRect(-94, y + 14, 188, 2);
  }
  g.rotate(Math.PI / 4);
  beam(-8);
  g.rotate(-Math.PI / 2);
  beam(-8);
  g.rotate(Math.PI / 4);
  for (let i = 0; i < 4; i++) {
    beam(-63);
    g.rotate(Math.PI / 2);
  }
  g.restore();
  bolts(g);
  grain(g, 38);
}

// Halo compartilhado pelas luzes da arquibancada e pelos pavios.
export function glow(g, size) {
  const r = size / 2;
  const gradient = g.createRadialGradient(r, r, 0, r, r, r);
  gradient.addColorStop(0, 'white');
  gradient.addColorStop(.15, '#ffffff99');
  gradient.addColorStop(.5, '#ffffff26');
  gradient.addColorStop(1, '#ffffff00');
  g.fillStyle = gradient;
  g.fillRect(0, 0, size, size);
}

export function addStands(group) {
  addGoals(group);
  // A abertura central da textura mede 59% × 64%. A borda fica sob a arena.
  const map = new THREE.TextureLoader().load('assets/ui/stands.webp');
  map.colorSpace = THREE.SRGBColorSpace;
  // Escurece as últimas fileiras até a cor do fundo em telas ultralargas.
  const seats = new THREE.PlaneGeometry(COLS * 1.69, ROWS * 1.56, 24, 24);
  const uv = seats.attributes.uv;
  const colors = [];
  for (let i = 0; i < uv.count; i++) {
    const edge = Math.max(Math.abs(uv.getX(i) - .5), Math.abs(uv.getY(i) - .5));
    const light = 1 - THREE.MathUtils.smoothstep(edge, .39, .5);
    colors.push(light, light, light);
  }
  seats.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const stands = new THREE.Mesh(seats, new THREE.MeshBasicMaterial({ map, vertexColors: true }));
  stands.rotation.x = -Math.PI / 2;
  stands.position.y = -.08;
  group.add(stands);

  const flare = new THREE.SpriteMaterial({
    map: texture(128, glow), blending: THREE.AdditiveBlending,
    color: 0x8dcfff, depthWrite: false, transparent: true,
  });
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const light = new THREE.Sprite(flare);
    light.position.set(x * (COLS / 2 + .76), .4, z * (ROWS / 2 - .38));
    light.scale.setScalar(4.8);
    group.add(light);
  }

  const rail = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, .06, 1),
    new THREE.MeshBasicMaterial({ color: 0xffbd49 }), 2 * (COLS + ROWS)
  );
  const m = new THREE.Matrix4();
  let n = 0;
  for (const side of [-1, 1]) {
    for (let x = 1; x < COLS; x += 2) {
      m.makeScale(.65, 1, .085).setPosition(x - (COLS - 1)/2, .32, side * (ROWS-1)/2);
      rail.setMatrixAt(n++, m);
    }
    for (let z = 1; z < ROWS; z += 2) {
      m.makeScale(.085, 1, .65).setPosition(side * (COLS-1)/2, .32, z - (ROWS-1)/2);
      rail.setMatrixAt(n++, m);
    }
  }
  rail.count = n;
  group.add(rail);
}

export function playerMarker() {
  const map = texture(128, (g) => {
    g.lineWidth = 15;
    g.strokeStyle = '#a0ffff';
    g.shadowBlur = 14;
    g.shadowColor = '#00efff';
    g.beginPath();
    g.moveTo(22, 38);
    g.lineTo(64, 80);
    g.lineTo(106, 38);
    for (let i = 0; i < 3; i++) g.stroke();
  });
  const marker = new THREE.Sprite(new THREE.SpriteMaterial({map, depthTest: false, depthWrite: false}));
  marker.renderOrder = 12;
  marker.scale.setScalar(.75);
  return marker;
}

export function mud(g, size) {
  const earth = g.createRadialGradient(56, 60, 12, 64, 64, 62);
  earth.addColorStop(0, '#815238');
  earth.addColorStop(.7, '#5e3721');
  earth.addColorStop(1, '#341d13');
  g.fillStyle = earth;
  for (let i = 0; i < 80; i++) {
    const a = i * 2.4, r = Math.random() * size * .39;
    g.beginPath();
    g.arc(64 + Math.cos(a)*r, 64 + Math.sin(a)*r, Math.random()*14 + 5, 0, 2*Math.PI);
    g.fill();
  }
  for (let i = 0; i < 10; i++) {
    g.strokeStyle = '#ffd7b484';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(32 + Math.random()*64, 32 + Math.random()*64, 9, 4, 0, 3, 5);
    g.stroke();
  }
  grain(g, 38);
}

function addGoals(group) {
  // Uma textura vazada sobre o perímetro deixa as casas jogáveis livres.
  const net = texture(256, g => {
    g.fillStyle = '#071226cc';
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#dae5f1b0';
    for (let i = 0; i < 256; i += 32) g.fillRect(i, 0, 3, 256);
    for (let i = 0; i < 256; i += 10) g.fillRect(0, i, 256, 1);
  });
  const mat = new THREE.MeshBasicMaterial({map: net, transparent: true});
  const frame = new THREE.MeshStandardMaterial({color: 0xf7faff, roughness: .28});
  const grid = new THREE.PlaneGeometry(.76, 2.85);
  const bar = new THREE.BoxGeometry(1, .065, .065);
  for (const side of [-1, 1]) {
    const x = side * (COLS - 1) / 2;
    const goal = new THREE.Mesh(grid, mat);
    goal.rotation.x = -Math.PI/2;
    goal.position.set(x, .39, 0);
    group.add(goal);
    for (const end of [-1, 1]) {
      const post = new THREE.Mesh(bar, frame);
      post.position.set(x, .44, end * 1.41);
      post.scale.x = .82;
      group.add(post);
    }
    const crossbar = new THREE.Mesh(bar, frame);
    crossbar.rotation.y = Math.PI/2;
    crossbar.position.set(x - side*.38, .44, 0);
    crossbar.scale.x = 2.86;
    group.add(crossbar);
  }
}
