import * as THREE from 'three';
export const VOLT = 0xE6FF3F, BG = 0x0A0F0C;
export function lowEnd() {
  const c = navigator.connection || {};
  return matchMedia('(prefers-reduced-motion: reduce)').matches || c.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) || !('WebGLRenderingContext' in window);
}
export function setup(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(BG, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 600);
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = -((e.clientY / innerHeight) * 2 - 1); }, { passive: true });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; mouse.tx = Math.max(-1, Math.min(1, e.gamma / 30)); mouse.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30)); }, { passive: true });
  return { renderer, scene, camera, mouse };
}
export function scrollProgress(el) {   // 0..1 across the tall hero section
  const r = el.getBoundingClientRect(); const total = r.height - innerHeight;
  return total <= 0 ? 0 : Math.max(0, Math.min(1, -r.top / total));
}
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t < .5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
