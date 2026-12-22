import type { CanvasRenderer, CanvasRendererFrame, ChannelName } from '@/types';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rgba = (hex: string, alpha = 1) => {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = Number.parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const palette = {
  paper: '#F9F9F9',
  ink: '#000000',
  charcoal: '#222222',
  muted: '#555555',
  cyan: '#00B7EB',
  magenta: '#FF2D8D',
  yellow: '#FFD400',
  key: '#111111',
};

export function resizeCanvas(canvas: HTMLCanvasElement, width: number, height: number, dpr = window.devicePixelRatio || 1) {
  const nextWidth = Math.max(1, Math.floor(width));
  const nextHeight = Math.max(1, Math.floor(height));
  canvas.width = Math.floor(nextWidth * dpr);
  canvas.height = Math.floor(nextHeight * dpr);
  canvas.style.width = `${nextWidth}px`;
  canvas.style.height = `${nextHeight}px`;
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width: nextWidth, height: nextHeight, dpr };
}

const clear = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = palette.paper;
  ctx.fillRect(0, 0, width, height);
};

const drawScanlines = (ctx: CanvasRenderingContext2D, width: number, height: number, alpha = 0.08) => {
  ctx.save();
  ctx.fillStyle = rgba(palette.ink, alpha);
  for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 1);
  ctx.restore();
};

const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number, step = 24, alpha = 0.08) => {
  ctx.save();
  ctx.strokeStyle = rgba(palette.ink, alpha);
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }
  ctx.restore();
};

const drawRadialLight = (ctx: CanvasRenderingContext2D, width: number, height: number, x: number, y: number, radius: number, color: string, alpha = 1) => {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, rgba(color, alpha));
  gradient.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
};

const drawMoir = (ctx: CanvasRenderingContext2D, width: number, height: number, frame: CanvasRendererFrame, color: string) => {
  const cx = width * 0.5 + Math.sin(frame.time * 0.0007) * width * 0.08;
  const cy = height * 0.5 + Math.cos(frame.time * 0.0006) * height * 0.08;
  const rings = 18;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.strokeStyle = rgba(color, 0.35);
  for (let i = 0; i < rings; i += 1) {
    const radius = ((Math.min(width, height) * 0.12) + i * 10) * (0.9 + frame.zoom * 0.12);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
};

const drawOverprint = (ctx: CanvasRenderingContext2D, width: number, height: number, frame: CanvasRendererFrame) => {
  const w = width * 0.42;
  const h = height * 0.42;
  const x = width * 0.18 + Math.sin(frame.time * 0.0008) * width * 0.03;
  const y = height * 0.18 + Math.cos(frame.time * 0.0009) * height * 0.03;
  const layers: [string, number, number, number][] = [
    [palette.cyan, 0, 0, 0.8],
    [palette.magenta, 12, -8, 0.72],
    [palette.yellow, -10, 10, 0.62],
    [palette.key, 6, 6, 0.22],
  ];
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  layers.forEach(([color, dx, dy, alpha]) => {
    ctx.fillStyle = rgba(color, alpha);
    ctx.fillRect(x + dx, y + dy, w, h);
  });
  ctx.restore();
};

const drawHatch = (ctx: CanvasRenderingContext2D, width: number, height: number, frame: CanvasRendererFrame, color: string) => {
  const spacing = 10 + frame.zoom * 6;
  const tilt = Math.sin(frame.time * 0.001) * 0.35;
  ctx.save();
  ctx.strokeStyle = rgba(color, 0.28);
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -height; x < width + height; x += spacing) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height * tilt, height);
  }
  ctx.stroke();
  ctx.restore();
};

const renderCyan: CanvasRenderer['render'] = (ctx, frame) => {
  clear(ctx, frame.width, frame.height);
  drawGrid(ctx, frame.width, frame.height, 28, 0.06);
  drawMoir(ctx, frame.width, frame.height, frame, palette.cyan);
  drawRadialLight(ctx, frame.width, frame.height, frame.pointerX, frame.pointerY, Math.max(frame.width, frame.height) * 0.45, palette.cyan, 0.22);
  drawScanlines(ctx, frame.width, frame.height, 0.05);
};

const renderMagenta: CanvasRenderer['render'] = (ctx, frame) => {
  clear(ctx, frame.width, frame.height);
  drawOverprint(ctx, frame.width, frame.height, frame);
  drawHatch(ctx, frame.width, frame.height, frame, palette.magenta);
  drawRadialLight(ctx, frame.width, frame.height, lerp(frame.width * 0.25, frame.pointerX, 0.7), lerp(frame.height * 0.75, frame.pointerY, 0.7), Math.max(frame.width, frame.height) * 0.38, palette.magenta, 0.18);
};

const renderYellow: CanvasRenderer['render'] = (ctx, frame) => {
  clear(ctx, frame.width, frame.height);
  const bands = 12;
  ctx.save();
  for (let i = 0; i < bands; i += 1) {
    const t = i / bands;
    const y = t * frame.height;
    const offset = Math.sin(frame.time * 0.0012 + t * Math.PI * 4) * (frame.glitch * 18 + 6);
    ctx.fillStyle = rgba(palette.yellow, 0.12 + t * 0.08);
    ctx.fillRect(offset, y, frame.width, frame.height / bands + 1);
  }
  ctx.restore();
  drawGrid(ctx, frame.width, frame.height, 32, 0.05);
  drawRadialLight(ctx, frame.width, frame.height, frame.pointerX, frame.pointerY, Math.max(frame.width, frame.height) * 0.5, palette.yellow, 0.16);
};

const renderKey: CanvasRenderer['render'] = (ctx, frame) => {
  clear(ctx, frame.width, frame.height);
  ctx.save();
  ctx.fillStyle = palette.charcoal;
  ctx.fillRect(0, 0, frame.width, frame.height);
  ctx.globalCompositeOperation = 'screen';
  drawMoir(ctx, frame.width, frame.height, frame, palette.paper);
  drawHatch(ctx, frame.width, frame.height, frame, palette.paper);
  ctx.globalCompositeOperation = 'source-over';
  drawRadialLight(ctx, frame.width, frame.height, frame.pointerX, frame.pointerY, Math.max(frame.width, frame.height) * 0.42, palette.paper, 0.12);
  drawScanlines(ctx, frame.width, frame.height, 0.12);
  ctx.restore();
};

export const canvasRenderers: CanvasRenderer[] = [
  { id: 'cyan', label: 'Cyan Channel', render: renderCyan },
  { id: 'magenta', label: 'Magenta Channel', render: renderMagenta },
  { id: 'yellow', label: 'Yellow Channel', render: renderYellow },
  { id: 'key', label: 'Key Channel', render: renderKey },
];

export function getRendererByChannel(channel: ChannelName) {
  const map: Record<ChannelName, CanvasRenderer> = {
    Cyan: canvasRenderers[0],
    Magenta: canvasRenderers[1],
    Yellow: canvasRenderers[2],
    Key: canvasRenderers[3],
  };
  return map[channel];
}

export default canvasRenderers;