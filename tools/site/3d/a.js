// Direction A — "Track & Gates": a sprint track receding into the dark, three gates (0 · 21 · 42), particles streaming past.
import * as THREE from 'three';
import { VOLT, setup, scrollProgress, lerp, ease, lowEnd } from './common.js';
const canvas = document.getElementById('gl'), hero = document.getElementById('hero');
if (lowEnd()) { document.body.classList.add('static'); } else {
  const { renderer, scene, camera, mouse } = setup(canvas);
  scene.fog = new THREE.Fog(0x0A0F0C, 20, 260);
  // lanes
  const lanes = [], L = 340, W = 2.2;
  for (let i = -4; i <= 4; i++) { lanes.push(i * W, 0, 10, i * W, 0, -L); }
  for (let z = 0; z >= -L; z -= 10) { lanes.push(-4 * W, 0, z, 4 * W, 0, z); }     // 10 m ticks
  const laneGeo = new THREE.BufferGeometry(); laneGeo.setAttribute('position', new THREE.Float32BufferAttribute(lanes, 3));
  scene.add(new THREE.LineSegments(laneGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .16 })));
  const mid = new THREE.BufferGeometry(); mid.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.01, 10, 0, 0.01, -L], 3));
  scene.add(new THREE.Line(mid, new THREE.LineBasicMaterial({ color: VOLT, transparent: true, opacity: .55 })));
  // gates: 0 m, 21 m*? → placed at 0 / 105 / 210 units so the 42 gate sits deep in the fog
  const GZ = [-12, -117, -222], gates = [];
  GZ.forEach((z, i) => {
    const g = new THREE.Group();
    const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4 * W * 2 + 2, 7, 0.6)), new THREE.LineBasicMaterial({ color: VOLT, transparent: true, opacity: .9 }));
    frame.position.y = 3.5; g.add(frame);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(4 * W * 2 + 2, .5), new THREE.MeshBasicMaterial({ color: VOLT, transparent: true, opacity: .0, side: THREE.DoubleSide }));
    glow.rotation.x = -Math.PI / 2; glow.position.y = .02; g.add(glow);   // light bar on the ground under the frame
    g.position.z = z; scene.add(g); gates.push({ g, frame, glow, i });
  });
  // particles streaming toward the camera
  const N = 1400, pos = new Float32Array(N * 3), spd = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * 60; pos[i * 3 + 1] = Math.random() * 14; pos[i * 3 + 2] = -Math.random() * L; spd[i] = .4 + Math.random() * 1.6; }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffffff, size: .09, transparent: true, opacity: .7, sizeAttenuation: true }));
  scene.add(pts);
  const vpts = new THREE.Points(pGeo.clone(), new THREE.PointsMaterial({ color: VOLT, size: .14, transparent: true, opacity: .9 })); vpts.geometry.setDrawRange(0, 220); scene.add(vpts);
  // HTML labels that follow the gates
  const labels = [...document.querySelectorAll('[data-gate]')], v = new THREE.Vector3();
  const clock = new THREE.Clock();
  let p = 0;
  function frame() {
    const dt = Math.min(clock.getDelta(), .05);
    p = lerp(p, scrollProgress(hero), .08);
    mouse.x = lerp(mouse.x, mouse.tx, .06); mouse.y = lerp(mouse.y, mouse.ty, .06);
    const e = ease(p);
    camera.position.set(mouse.x * 1.6, 2.2 + mouse.y * .6 + e * 1.5, 14 - e * 218);
    camera.lookAt(mouse.x * .4, 2.4, camera.position.z - 40);
    const a = pos; for (let i = 0; i < N; i++) { a[i * 3 + 2] += spd[i] * dt * (10 + e * 40); if (a[i * 3 + 2] > camera.position.z + 2) a[i * 3 + 2] = camera.position.z - L; }
    pGeo.attributes.position.needsUpdate = true; vpts.geometry.attributes.position.array.set(a); vpts.geometry.attributes.position.needsUpdate = true;
    gates.forEach(({ g, frame, glow, i }) => {
      const d = g.position.z - camera.position.z, near = Math.max(0, 1 - Math.abs(d + 18) / 30);
      frame.material.opacity = .3 + near * .7; glow.material.opacity = near * .5;
      const lb = labels[i]; if (!lb) return;
      v.set(0, 7.6, g.position.z).project(camera);
      const vis = d < -2 && d > -95 && v.z < 1;                               // only the gate ahead of you gets a label
      lb.style.opacity = vis ? Math.min(1, (95 + d) / 40) * (.4 + near * .6) : 0;
      lb.style.transform = `translate(-50%,-100%) translate(${(v.x * .5 + .5) * innerWidth}px,${(-v.y * .5 + .5) * innerHeight}px)`;
      lb.classList.toggle('on', near > .5);
    });
    renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  frame();
}
