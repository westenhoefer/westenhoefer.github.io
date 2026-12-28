// The sky behind every page: two stars circling each other above a planet. The copper star is Johannes, the
// blue one is the AI. The pointer has the gravity of a black hole and bends the light of everything behind it.
import type { Topic } from '../site';
import type { Author } from '../writing';

type Colour = [number, number, number];
type Scene = Topic | 'home';
interface Star {
  x: number;
  y: number;
  mass: number;
  r: number;
  colour: Colour;
  power: number;
  body: Colour;
}

const COPPER: Colour = [255, 121, 78];
const ICE: Colour = [181, 220, 255];

// How the two stars stand to each other says what the topic is about:
// their masses, their distance, how fast they circle, and how far they have set.
const scenes: Record<Scene, { copper: number; ice: number; distance: number; speed: number; dusk: number }> = {
  home: { copper: 1, ice: 1, distance: 0.31, speed: 0.13, dusk: 0 },
  devlog: { copper: 1, ice: 1, distance: 0.19, speed: 0.5, dusk: 0 },
  'ai-safety': { copper: 0.4, ice: 2.6, distance: 0.34, speed: 0.07, dusk: 0 },
  software: { copper: 0.8, ice: 1.5, distance: 0.25, speed: 0.22, dusk: 0 },
  homelab: { copper: 0.3, ice: 0.25, distance: 0.42, speed: 0.04, dusk: 1 },
};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));
const rgb = (c: readonly number[], a = 1) => `rgba(${c.map(Math.round).join()},${a})`;
const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const canvas = document.querySelector<HTMLCanvasElement>('canvas.sky')!;
const g = canvas.getContext('2d')!;
const limb = document.createElement('canvas');
const lg = limb.getContext('2d')!;

let W = 0;
let H = 0;
// Where the top of the planet is, as a share of the height, and how large the planet is. The front page sets both in CSS.
let horizon = 0.8;
let curve = 1.25;
let dots: { x: number; y: number; size: number; phase: number; tint: number }[] = [];
let target = scenes[(canvas.dataset.scene as Scene) ?? 'home'];
const current = { ...target };
const pointer = { toX: 0, toY: 0, x: 0, y: 0, on: 0, pull: 0, thumb: false };
const power: Record<Author, number> = { J: 0, A: 0 };
let time = 0;
let phase = 2.6;

export function setScene(scene: Scene) {
  target = scenes[scene];
  if (still) settle();
}

// A star brightens while its author writes.
export function shine(by: Author, amount: number) {
  power[by] = Math.min(1.2, power[by] + amount);
}

function step(dt: number) {
  time += dt;
  phase += current.speed * dt;
  const turn = 1 - Math.exp(-dt * 1.8);
  for (const key of Object.keys(current) as (keyof typeof current)[]) current[key] = lerp(current[key], target[key], turn);
  const follow = 1 - Math.exp(-dt * (pointer.thumb ? 14 : 7));
  pointer.x = lerp(pointer.x, pointer.toX, follow);
  pointer.y = lerp(pointer.y, pointer.toY, follow);
  pointer.pull = lerp(pointer.pull, pointer.on, 1 - Math.exp(-dt * (pointer.thumb && pointer.on ? 9 : 4)));
  power.J *= Math.exp(-dt * 2.2);
  power.A *= Math.exp(-dt * 2.2);
}

// Without motion, jump to where everything would come to rest and draw once.
function settle() {
  Object.assign(current, target);
  Object.assign(pointer, { x: pointer.toX, y: pointer.toY, pull: pointer.on });
  power.J = power.A = 0;
  draw();
}

function stars(cx: number, cy: number): [Star, Star] {
  const { copper, ice } = current;
  const total = copper + ice;
  const distance = current.distance * Math.min(W * 1.25, H * (horizon / 0.8));
  const size = Math.min(W, H) * 0.034;
  const c = Math.cos(phase);
  const s = Math.sin(phase);
  // An orbit seen at an angle, around the common centre of mass
  const at = (k: number) => ({ x: cx + (c * 0.96 - s * 0.28) * k, y: cy + (s * 0.48 + c * 0.28) * k });
  const star = (k: number, mass: number, r: number, colour: Colour, by: Author): Star => ({
    ...at(k),
    mass,
    r,
    colour,
    power: 0.85 + power[by] * 0.45,
    body: colour.map((v) => lerp(v, 255, clamp(0.35 + power[by] * 0.4))) as Colour,
  });
  return [
    star((distance * ice) / total, copper, size * Math.sqrt(copper) * 1.25, COPPER, 'J'),
    star((-distance * copper) / total, ice, size * Math.sqrt(ice), ICE, 'A'),
  ];
}

function draw() {
  if (W < 2 || H < 2) return; // not laid out yet
  const tall = H > W;
  const unit = Math.min(W, H);
  const { dusk } = current;
  const pair = stars(W * (tall ? 0.6 : 0.78), H * ((tall ? 0.56 / 0.84 : 0.4 / 0.8) * horizon + 0.62 * dusk));
  // A thumb hides what is under it, so its gravity has to reach well past it.
  const einstein = pointer.pull * Math.min(innerWidth, innerHeight) * (pointer.thumb ? 0.2 : 0.085);

  const light = pair.map((s) => s.mass * s.power * (1 - dusk));
  const total = light[0] + light[1] + 0.8;
  const sky = [13, 17, 38].map((v, i) => v + (COPPER[i] * light[0] * 0.09 + ICE[i] * light[1] * 0.15) / total);
  let fill = g.createLinearGradient(0, 0, 0, H);
  fill.addColorStop(0, '#05060d');
  fill.addColorStop(0.8, rgb(sky));
  g.fillStyle = fill;
  g.fillRect(0, 0, W, H);

  // Where a point behind the pointer appears. Gravity shows it twice: once outside (1), once inside (-1).
  const lens = (x: number, y: number, side: 1 | -1) => {
    const dx = x - pointer.x;
    const dy = y - pointer.y;
    const r = Math.hypot(dx, dy) || 0.01;
    const k = (r + side * Math.sqrt(r * r + 4 * einstein * einstein)) / 2 / r;
    return [pointer.x + dx * k, pointer.y + dy * k] as const;
  };

  for (const dot of dots) {
    const x = (dot.x + time * 1.5) % (W * 1.1);
    const alpha = (0.35 + 0.45 * dusk) * (0.75 + 0.25 * Math.sin(time * 1.2 + dot.phase));
    g.fillStyle = dot.tint < 0.12 ? rgb(COPPER, alpha) : dot.tint < 0.3 ? rgb(ICE, alpha) : `rgba(255,255,255,${alpha})`;
    if (einstein < 1 || Math.hypot(x - pointer.x, dot.y - pointer.y) > einstein * 14) {
      g.fillRect(x - dot.size / 2, dot.y - dot.size / 2, dot.size, dot.size);
      continue;
    }
    const [X, Y] = lens(x, dot.y, 1);
    const stretch = Math.min(pointer.thumb ? 9 : 4, 1 / Math.max(0.1, 1 - (einstein / Math.hypot(X - pointer.x, Y - pointer.y)) ** 4));
    const angle = Math.atan2(Y - pointer.y, X - pointer.x) + Math.PI / 2;
    const half = dot.size * stretch * 0.9;
    g.strokeStyle = g.fillStyle;
    g.lineWidth = dot.size;
    if (pointer.thumb) {
      // Light that is bent this much also gets brighter
      g.globalAlpha = 1;
      g.lineWidth = Math.max(dot.size, Math.min(2, 0.6 + stretch * 0.25) * pointer.pull);
    }
    g.beginPath();
    g.moveTo(X - Math.cos(angle) * half, Y - Math.sin(angle) * half);
    g.lineTo(X + Math.cos(angle) * half, Y + Math.sin(angle) * half);
    g.stroke();
  }

  g.globalCompositeOperation = 'lighter';
  for (const s of pair) {
    const [x, y] = einstein > 1 ? lens(s.x, s.y, 1) : [s.x, s.y];
    const R = s.r * 11;
    const p = Math.min(1.5, s.power);
    fill = g.createRadialGradient(x, y, 0, x, y, R);
    fill.addColorStop(0, rgb(s.colour, 0.5 * p));
    fill.addColorStop(0.15, rgb(s.colour, 0.2 * p));
    fill.addColorStop(0.45, rgb(s.colour, 0.055 * p));
    fill.addColorStop(1, rgb(s.colour, 0));
    g.fillStyle = fill;
    g.fillRect(x - R, y - R, 2 * R, 2 * R);
  }
  g.globalCompositeOperation = 'source-over';

  for (const s of pair) drawStar(s, einstein, lens);
  drawPlanet(pair, sky, unit);
}

function drawStar(s: Star, einstein: number, lens: (x: number, y: number, side: 1 | -1) => readonly [number, number]) {
  const distance = Math.hypot(s.x - pointer.x, s.y - pointer.y);
  if (einstein < 1 || distance > einstein * 12) {
    const fill = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
    fill.addColorStop(0, '#fff');
    fill.addColorStop(0.75, rgb(s.body));
    fill.addColorStop(0.92, rgb(s.colour, 0.8));
    fill.addColorStop(1, rgb(s.colour, 0));
    g.fillStyle = fill;
    g.beginPath();
    g.arc(s.x, s.y, s.r, 0, 7);
    g.fill();
    return;
  }
  const outline = (side: 1 | -1) => {
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const [x, y] = lens(s.x + Math.cos(a) * s.r * 0.93, s.y + Math.sin(a) * s.r * 0.93, side);
      if (i) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.closePath();
  };
  const [x, y] = lens(s.x, s.y, 1);
  const fill = g.createRadialGradient(x, y, 0, x, y, s.r * 2.2);
  fill.addColorStop(0, '#fff');
  fill.addColorStop(0.4, rgb(s.body));
  fill.addColorStop(1, rgb(s.colour));
  g.fillStyle = fill;
  g.shadowColor = rgb(s.colour);
  g.shadowBlur = 18;
  g.beginPath();
  outline(1);
  if (distance < s.r) outline(-1); // pointer on the star: both images join into a ring
  g.fill('evenodd');
  const second = distance < s.r ? 0 : smooth(1 - (distance - s.r) / (einstein * 1.1));
  if (second > 0.01) {
    g.globalAlpha = second;
    g.beginPath();
    outline(-1);
    g.fill();
    g.globalAlpha = 1;
  }
  g.shadowBlur = 0;
}

function drawPlanet(pair: Star[], sky: number[], unit: number) {
  const R = Math.max(W, H) * curve;
  const px = W * 0.56;
  const py = H * horizon + R;
  g.fillStyle = rgb(sky.map((v) => v * 0.16 + 2));
  g.beginPath();
  g.arc(px, py, R, 0, 7);
  g.fill();

  // Each star lights the edge of the planet that faces it
  for (const s of pair) {
    const n = Math.hypot(s.x - px, s.y - py);
    const strength = clamp(s.power * Math.sqrt(s.mass) * 0.85, 0, 1.25) * smooth((n - R + unit * 0.1) / (unit * 0.2));
    if (strength < 0.01) continue;
    const x = px + ((s.x - px) / n) * R;
    const y = py + ((s.y - py) / n) * R;
    lg.setTransform(0.5, 0, 0, 0.5, 0, 0);
    lg.globalCompositeOperation = 'source-over';
    lg.clearRect(0, 0, W, H);
    let fill = lg.createRadialGradient(px, py, R - unit * 0.16, px, py, R + unit * 0.05);
    fill.addColorStop(0, '#fff0');
    fill.addColorStop(0.6, '#ffffff30');
    fill.addColorStop(0.755, '#fff');
    fill.addColorStop(0.8, '#ffffff66');
    fill.addColorStop(1, '#fff0');
    lg.fillStyle = fill;
    lg.fillRect(0, 0, W, H);
    lg.globalCompositeOperation = 'source-in';
    fill = lg.createRadialGradient(x, y, 0, x, y, W * 0.55);
    fill.addColorStop(0, rgb(s.colour, clamp(0.95 * strength)));
    fill.addColorStop(0.35, rgb(s.colour, clamp(0.45 * strength)));
    fill.addColorStop(1, rgb(s.colour, 0));
    lg.fillStyle = fill;
    lg.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    g.drawImage(limb, 0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
  }

  // The ground runs on into the page below
  const fill = g.createLinearGradient(0, H * 0.88, 0, H);
  fill.addColorStop(0, rgb(PAPER, 0));
  fill.addColorStop(1, rgb(PAPER));
  g.fillStyle = fill;
  g.fillRect(0, H * 0.88, W, H * 0.12 + 1);
}

const PAPER = [7, 9, 14]; // --paper in global.css

function resize() {
  const scale = Math.min(devicePixelRatio || 1, 2);
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  const style = getComputedStyle(canvas);
  horizon = parseFloat(style.getPropertyValue('--horizon')) || (H > W ? 0.84 : 0.8);
  curve = parseFloat(style.getPropertyValue('--curve')) || 1.25;
  canvas.width = W * scale;
  canvas.height = H * scale;
  limb.width = W / 2;
  limb.height = H / 2;
  g.setTransform(scale, 0, 0, scale, 0, 0);
  dots = Array.from({ length: Math.min(6000, Math.round((W * H) / 460)) }, (_, i) => ({
    x: hash(i, 1) * W * 1.1,
    y: hash(i, 2) * H,
    size: hash(i, 3) ** 6 * 1.5 + 0.45,
    phase: hash(i, 4) * 6.3,
    tint: hash(i, 5),
  }));
  draw();
}
new ResizeObserver(resize).observe(canvas);

function pullTo(x: number, y: number, thumb: boolean) {
  const box = canvas.getBoundingClientRect();
  pointer.thumb = thumb;
  pointer.toX = x - box.left;
  pointer.toY = y - box.top;
  // Appear at the pointer, don't fly in from the last place
  if (!pointer.on && pointer.pull < 0.05) Object.assign(pointer, { x: pointer.toX, y: pointer.toY });
  pointer.on = pointer.toY < H ? 1 : 0;
}
const release = () => (pointer.on = 0);

const move = (event: PointerEvent) => {
  if (event.pointerType === 'touch') return; // see below
  pullTo(event.clientX, event.clientY, false);
  if (still && event.type === 'pointerdown') settle();
};
addEventListener('pointermove', move);
addEventListener('pointerdown', move);
document.documentElement.addEventListener('pointerleave', (event) => event.pointerType !== 'touch' && release());

// Touch events go on while the page scrolls, pointer events stop. A swipe scrolls as usual; a thumb that rests
// on the sky for a moment first can then move freely in every direction.
let touchedAt = 0;
let holding = false;
let scrolling = false;
const opening = document.querySelector('.opening');
const touch = (event: TouchEvent) => {
  const { clientX, clientY } = event.touches[0];
  if (event.type === 'touchstart') {
    touchedAt = event.timeStamp;
    holding = scrolling = false;
  } else if (!holding && !scrolling) {
    holding = event.timeStamp - touchedAt > 180 && event.touches.length === 1 && Boolean(opening?.contains(event.target as Node));
    scrolling = !holding;
  }
  if (holding && event.cancelable) event.preventDefault();
  pullTo(clientX, clientY, true);
  if (still && event.type === 'touchstart') settle();
};
const lift = (event: TouchEvent) => {
  if (event.touches.length) return;
  release();
  if (still) settle();
};
addEventListener('touchstart', touch, { passive: true });
addEventListener('touchmove', touch, { passive: false });
addEventListener('touchend', lift);
addEventListener('touchcancel', lift);

// Only draw while the sky is on screen
if (!still) {
  let last = 0;
  let request = 0;
  const frame = (now: number) => {
    step(clamp((now - last) / 1000, 0, 0.04));
    last = now;
    draw();
    request = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(request);
    if (entry.isIntersecting) request = requestAnimationFrame(frame);
  }).observe(canvas);
}
