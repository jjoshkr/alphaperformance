// Direction B — "The Ball Opens": a geodesic football that splits into shards on scroll, revealing a volt core and the count 0 → 21 → 42.
import * as THREE from 'three';
import { VOLT, setup, scrollProgress, lerp, ease, lowEnd } from './common.js';
const canvas = document.getElementById('gl'), hero = document.getElementById('hero'), counter = document.getElementById('count');
if (lowEnd()) { document.body.classList.add('static'); } else {
  const { renderer, scene, camera, mouse } = setup(canvas);
  camera.position.set(0, 0, 6.2);
  const geo = new THREE.IcosahedronGeometry(1.7, 2).toNonIndexed();
  const n = geo.attributes.position.count, center = new Float32Array(n * 3), rnd = new Float32Array(n), pa = geo.attributes.position.array;
  for (let f = 0; f < n; f += 3) {
    const cx = (pa[f * 3] + pa[f * 3 + 3] + pa[f * 3 + 6]) / 3, cy = (pa[f * 3 + 1] + pa[f * 3 + 4] + pa[f * 3 + 7]) / 3, cz = (pa[f * 3 + 2] + pa[f * 3 + 5] + pa[f * 3 + 8]) / 3, r = Math.random();
    for (let k = 0; k < 3; k++) { center.set([cx, cy, cz], (f + k) * 3); rnd[f + k] = r; }
  }
  geo.setAttribute('aCenter', new THREE.BufferAttribute(center, 3)); geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1));
  const uni = { uP: { value: 0 }, uT: { value: 0 }, uVolt: { value: new THREE.Color(VOLT) } };
  const vert = `attribute vec3 aCenter; attribute float aRnd; uniform float uP; uniform float uT; varying float vR; varying vec3 vN; varying float vEdge;
    void main(){ vR=aRnd; vN=normalize(aCenter); vec3 local=position-aCenter; float s=1.0-uP*0.35;
      float ang=uP*((aRnd-0.5)*3.0+uT*0.15*aRnd); mat3 R=mat3(cos(ang),0.,sin(ang),0.,1.,0.,-sin(ang),0.,cos(ang));
      vec3 p=aCenter*(1.0+uP*(1.4+aRnd*2.2))+R*local*s+vN*sin(uT*1.2+aRnd*6.28)*0.03*uP;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`;
  const frag = `uniform vec3 uVolt; uniform float uP; varying float vR; varying vec3 vN;
    void main(){ float fres=pow(1.0-abs(dot(normalize(vN),vec3(0.,0.,1.))),2.0);
      vec3 base=mix(vec3(0.07,0.1,0.08),vec3(0.16,0.2,0.17),vR); vec3 c=mix(base,uVolt,fres*0.55+uP*0.25*vR);
      gl_FragColor=vec4(c,1.0);}`;
  const shell = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: frag }));
  const wire = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: `uniform vec3 uVolt; void main(){gl_FragColor=vec4(uVolt,0.55);}`, wireframe: true, transparent: true }));
  const grp = new THREE.Group(); grp.add(shell, wire); scene.add(grp);
  const core = new THREE.Mesh(new THREE.SphereGeometry(.42, 48, 48), new THREE.MeshBasicMaterial({ color: VOLT, transparent: true, opacity: 0 })); grp.add(core);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(.9, 32, 32), new THREE.MeshBasicMaterial({ color: VOLT, transparent: true, opacity: 0, side: THREE.BackSide })); grp.add(halo);
  // dust
  const N = 600, dp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const r = 3 + Math.random() * 9, t = Math.random() * 6.283, u = (Math.random() - .5) * 2; dp.set([r * Math.cos(t) * Math.sqrt(1 - u * u), r * u, r * Math.sin(t) * Math.sqrt(1 - u * u)], i * 3); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffffff, size: .035, transparent: true, opacity: .35 })); scene.add(dust);
  const clock = new THREE.Clock(); let p = 0;
  function frame() {
    const t = clock.getElapsedTime(); p = lerp(p, scrollProgress(hero), .08); const e = ease(p);
    mouse.x = lerp(mouse.x, mouse.tx, .05); mouse.y = lerp(mouse.y, mouse.ty, .05);
    uni.uP.value = e; uni.uT.value = t;
    grp.rotation.y = t * .18 + mouse.x * .5; grp.rotation.x = mouse.y * -.35 + Math.sin(t * .4) * .06;
    dust.rotation.y = -t * .02;
    core.material.opacity = Math.max(0, e - .15) * 1.1; core.scale.setScalar(1 + e * .5 + Math.sin(t * 2) * .02 * e);
    halo.material.opacity = Math.max(0, e - .3) * .07; halo.scale.setScalar(1 + e * .5);
    const portrait = innerHeight > innerWidth; grp.position.y = portrait ? .9 + e * .3 : .15; dust.position.y = grp.position.y;
    camera.position.z = (portrait ? 7.4 : 6.2) - e * 1.2; camera.lookAt(0, grp.position.y * .6, 0);
    const c = Math.round(e * 42); if (counter) { counter.textContent = c < 11 ? '0' : c < 32 ? '21' : '42'; counter.style.opacity = .25 + e * .75; }
    renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  frame();
}
