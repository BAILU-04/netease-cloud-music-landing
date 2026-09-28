import * as THREE from 'three';
import { GLTFLoader } from './vendor/three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from './vendor/three/addons/environments/RoomEnvironment.js';

// A physical object exhibit. This does not touch the existing opening hero.
const canvas = document.querySelector('#musicObjectCanvas');
const track = document.querySelector('.scene-story');
const page = document.querySelector('#page');
if (canvas && track && page) boot();
function boot() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) {
    reduced.addEventListener('change', () => { if (!reduced.matches) boot(); }, { once: true });
    return;
  }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); }
  catch { track.classList.add('objects-unavailable'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth <= 800 ? 1.4 : 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(37, 1, .1, 80);
  camera.position.set(0, 0, 10.8);
  const room = new RoomEnvironment(), pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose(); pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x777266, 2.2));
  [[0xfff6e9, 4.2, -3, 7, 8], [0xffffff, 3.5, 5, 3, -5], [0xf03b37, .45, -5, 0, 3]].forEach(([color, power, x, y, z]) => {
    const light = new THREE.DirectionalLight(color, power); light.position.set(x, y, z); scene.add(light);
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x161718, roughness: .35, metalness: .5 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x111213, roughness: .87, metalness: .05 });
  const silver = new THREE.MeshStandardMaterial({ color: 0xb3b6b7, roughness: .24, metalness: .9 });
  const accent = new THREE.MeshStandardMaterial({ color: 0xd42f35, roughness: .35, metalness: .1 });
  function mesh(geometry, material, parent, position = [0, 0, 0]) {
    const object = new THREE.Mesh(geometry, material); object.position.set(...position); parent.add(object); return object;
  }
  // Supporting vinyl uses original, lightweight solid geometry.
  function makeVinyl() {
    const group = new THREE.Group();
    mesh(new THREE.CylinderGeometry(1.52, 1.52, .065, 112), dark, group).rotation.x = Math.PI / 2;
    for (let r = .57; r < 1.46; r += .041) mesh(new THREE.TorusGeometry(r, .0035, 3, 100), silver, group, [0, 0, .035]);
    mesh(new THREE.CircleGeometry(.53, 64), accent, group, [0, 0, .04]);
    mesh(new THREE.RingGeometry(.045, .13, 48), silver, group, [0, 0, .044]);
    mesh(new THREE.CircleGeometry(.039, 32), rubber, group, [0, 0, .046]);
    const label = document.createElement('canvas'); label.width = label.height = 512;
    const ctx = label.getContext('2d'); ctx.fillStyle = '#f5eee2'; ctx.textAlign = 'center';
    ctx.font = '700 43px Arial'; ctx.fillText('CLOUD', 256, 138); ctx.fillText('MUSIC', 256, 184);
    ctx.font = '20px monospace'; ctx.fillText('SIDE A / 33⅓ RPM', 256, 352); ctx.fillText('SOUND OBJECT Nº 01', 256, 384);
    const texture = new THREE.CanvasTexture(label); texture.colorSpace = THREE.SRGBColorSpace;
    mesh(new THREE.PlaneGeometry(1.04, 1.04), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }), group, [0, 0, .05]);
    return group;
  }
  const headphones = new THREE.Group(), cassette = new THREE.Group(), ukulele = new THREE.Group();
  const headphoneCorners = [];
  const vinyl = makeVinyl();
  scene.add(headphones, cassette, ukulele, vinyl);
  const loader = new GLTFLoader();
  async function loadModel(url, target, size, axis = 'max') {
    try {
      const gltf = await loader.loadAsync(url);
      const box = new THREE.Box3().setFromObject(gltf.scene), center = box.getCenter(new THREE.Vector3()), dimensions = box.getSize(new THREE.Vector3());
      const factor = size / (axis === 'x' ? dimensions.x : Math.max(dimensions.x, dimensions.y, dimensions.z));
      gltf.scene.position.copy(center).multiplyScalar(-factor); gltf.scene.scale.setScalar(factor);
      if (target === headphones) {
        // Capture model-local bounds before the animated parent is attached.
        const bounds = new THREE.Box3().setFromObject(gltf.scene);
        for (const x of [bounds.min.x, bounds.max.x])
          for (const y of [bounds.min.y, bounds.max.y])
            for (const z of [bounds.min.z, bounds.max.z]) headphoneCorners.push(new THREE.Vector3(x, y, z));
      }
      target.add(gltf.scene);
      gltf.scene.traverse(object => {
        if (!object.isMesh) return;
        (Array.isArray(object.material) ? object.material : [object.material]).forEach(material => {
          if (material.map) material.map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        });
      });
      if (target === headphones) track.classList.add('objects-ready');
    } catch { target.visible = false; if (target === headphones) track.classList.add('objects-unavailable'); }
  }
  loadModel('assets/models/headphones.glb', headphones, 4.15);
  loadModel('assets/models/cassette-player.glb', cassette, 2);
  loadModel('assets/models/ukulele.glb', ukulele, 3.3);
  const clamp = v => Math.max(0, Math.min(1, v));
  const smooth = v => { const t = clamp(v); return t * t * (3 - 2 * t); };
  const lerp = THREE.MathUtils.lerp;
  let progress = window.sceneStory?.progress() || 0, targetProgress = progress;
  let inView = true, mobile = false, pointerX = 0, pointerY = 0, aimX = 0, aimY = 0, lastTime = 0;
  let activeTime = 0, idleTime = 0;
  const turn = Math.PI * 2;
  const idlePose = new THREE.Quaternion(), focusPose = new THREE.Quaternion(), pointerPose = new THREE.Quaternion();
  const recordPose = new THREE.Quaternion(), recordSpin = new THREE.Quaternion();
  const recordPosition = new THREE.Vector3(), recordAxis = new THREE.Vector3(0, 0, 1);
  const headphoneViewPose = new THREE.Quaternion();
  const headphoneCorner = new THREE.Vector3(), headphoneAnchor = new THREE.Vector3(), headphoneBase = new THREE.Vector3();
  const poseEuler = new THREE.Euler();
  function fitHeadphoneCloseup(focus, pass, t, drift) {
    const weight = focus * (1 - pass);
    if (mobile || weight <= 0 || !headphoneCorners.length) return;
    // Fit the whole rotated, three-dimensional model inside the right column.
    // Perspective includes each corner's depth, not just its front-on width.
    const tangentY = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const tangentX = tangentY * camera.aspect, depth = camera.position.z;
    const left = .04 * tangentX, right = .85 * tangentX;
    const top = (1 - 2 * Math.max(.19, 150 / page.clientHeight)) * tangentY;
    const bottom = -.74 * tangentY;
    const centerX = (left + right) / 2 + pointerX * .006 + Math.sin(t * .41) * .004;
    const centerY = (top + bottom) / 2 - pointerY * .004 + Math.sin(t * .72) * .006;
    let fittedScale = 1 + focus * .16;
    headphoneViewPose.copy(camera.quaternion).invert().multiply(headphones.quaternion);
    for (const corner of headphoneCorners) {
      headphoneCorner.copy(corner).applyQuaternion(headphoneViewPose);
      const { x, y, z } = headphoneCorner;
      const rightLimit = x + right * z, leftLimit = -x - left * z;
      const topLimit = y + top * z, bottomLimit = -y - bottom * z;
      if (rightLimit > 0) fittedScale = Math.min(fittedScale, depth * (right - centerX) / rightLimit);
      if (leftLimit > 0) fittedScale = Math.min(fittedScale, depth * (centerX - left) / leftLimit);
      if (topLimit > 0) fittedScale = Math.min(fittedScale, depth * (top - centerY) / topLimit);
      if (bottomLimit > 0) fittedScale = Math.min(fittedScale, depth * (centerY - bottom) / bottomLimit);
      if (z > 0) fittedScale = Math.min(fittedScale, (depth - camera.near) / z);
    }
    fittedScale = Math.max(.05, fittedScale * .99);
    headphoneAnchor.set(centerX * depth, centerY * depth, -depth)
      .applyQuaternion(camera.quaternion).add(camera.position);
    headphoneBase.set(2.25 + Math.sin(t * .41) * .10 * drift,
      -.1 + Math.sin(t * .72) * .17 * drift, Math.sin(t * .33) * .12 * drift);
    // Blend a correction, so the original travel out toward the record remains.
    headphones.position.addScaledVector(headphoneAnchor.sub(headphoneBase), weight);
    headphones.scale.setScalar(headphones.scale.x + (fittedScale - (1 + focus * .16)) * weight);
  }
  function resize() {
    const w = page.clientWidth, h = page.clientHeight; mobile = w <= 800;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 43 : 37; camera.updateProjectionMatrix();
  }
  track.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    const r = canvas.getBoundingClientRect(); aimX = (event.clientX - r.left) / r.width * 2 - 1; aimY = (event.clientY - r.top) / r.height * 2 - 1;
  }, { passive: true });
  track.addEventListener('pointerleave', () => { aimX = aimY = 0; });
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; }, { root: page, rootMargin: '150px' }).observe(track);
  window.addEventListener('resize', resize);
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); track.classList.add('objects-unavailable'); });
  canvas.addEventListener('webglcontextrestored', () => { if (headphones.children.length) track.classList.remove('objects-unavailable'); resize(); });
  window.musicObjectScene = { setProgress(value) { targetProgress = value; } }; resize();
  function draw(now) {
    requestAnimationFrame(draw);
    // Advance only visible time, so returning to the exhibit never jumps a turn.
    if (!inView || document.hidden || reduced.matches) { lastTime = 0; return; }
    const delta = Math.min(.05, (now - (lastTime || now)) / 1000); lastTime = now;
    const blend = 1 - Math.exp(-delta * 15);
    progress = lerp(progress, targetProgress, blend); pointerX = lerp(pointerX, aimX, blend * .5); pointerY = lerp(pointerY, aimY, blend * .5);
    activeTime += delta;
    const t = activeTime, focus = smooth((progress - .5) / 1.1), pass = smooth((progress - 2.48) / 1.04), approach = Math.sin(pass * Math.PI), spread = focus * (1 - pass), scale = mobile ? .59 : 1;
    // Hold the current orbit while scrolling into the close-up. Slerp takes the
    // shortest route to its front pose; returning resumes the same idle angle.
    if (focus <= .0001 && headphones.children.length) idleTime += delta;
    const drift = (mobile ? .55 : 1) * (1 - focus * .7);
    camera.position.set(pointerX * .24, -pointerY * .15, (mobile ? 9.8 : 10.8) - focus * .8 - approach * 1.25);
    camera.lookAt(pointerX * -.13, pointerY * .08, 0);
    headphones.position.set(mobile ? lerp(.16, -5, pass) : lerp(2.25, -15, pass), mobile ? lerp(-1.6, -.35, pass) : lerp(-.1, .36, pass), lerp(0, -4.4, pass));
    idlePose.setFromEuler(poseEuler.set(.08 + Math.sin(idleTime * .57) * .06, -.56 + idleTime * turn / 28, -.13 + Math.sin(idleTime * .43) * .075));
    focusPose.setFromEuler(poseEuler.set(-.06, -.22 + pass * .85, .04));
    pointerPose.setFromEuler(poseEuler.set(Math.sin(t * .37) * .016 + pointerY * .035, pointerX * .09, 0));
    headphones.quaternion.copy(idlePose).slerp(focusPose, focus).multiply(pointerPose);
    headphones.position.x += Math.sin(t * .41) * .10 * drift;
    headphones.position.y += Math.sin(t * .72) * .17 * drift;
    headphones.position.z += Math.sin(t * .33) * .12 * drift;
    headphones.scale.setScalar(scale * (1 + focus * .16 - pass * .16));
    fitHeadphoneCloseup(focus, pass, t, drift);
    vinyl.position.set(mobile ? lerp(1.5 + spread * 7, .15, pass) : lerp(4.6 + spread * 9, -2.55, pass), mobile ? lerp(-2.6 - spread * 4, -.25, pass) : lerp(-2.1 - spread * 5, .1, pass), lerp(.4 + spread * 3, 1.05, pass));
    vinyl.rotation.set(lerp(.36, .03, pass) + Math.sin(t * .49) * .045, lerp(-.4, -.27, pass) + Math.sin(t * .31) * .09, .22 - t * turn / 16);
    vinyl.position.y += Math.sin(t * .62 + 2.1) * .10 * scale;
    vinyl.scale.setScalar(scale * lerp(.83, mobile ? .94 : 1.32, pass));
    if (!mobile && pass > 0) {
      // Echo is an intentional edge-cropped record, not an orbiting object.
      // Anchor the final pose to the camera so aspect ratio and pointer parallax
      // cannot skew its face or change the 28%-of-diameter crop. Earlier scenes
      // and the compact mobile composition retain their existing motion.
      const depth = camera.position.z - 1.05;
      const frameHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * depth;
      const frameWidth = frameHeight * camera.aspect;
      const radius = Math.min(frameHeight * .39, frameWidth * .32);
      recordPosition.set(-frameWidth / 2 + radius * .44, -frameHeight * .05, -depth)
        .applyQuaternion(camera.quaternion).add(camera.position);
      vinyl.position.lerp(recordPosition, pass);
      recordSpin.setFromAxisAngle(recordAxis, .22 - t * turn / 16);
      recordPose.copy(camera.quaternion).multiply(recordSpin);
      vinyl.quaternion.slerp(recordPose, pass);
      vinyl.scale.setScalar(lerp(vinyl.scale.x, radius / 1.52, pass));
    }
    cassette.position.set(mobile ? 1.38 + spread * 5 : 4.35 + spread * 12, mobile ? -.3 + spread * 6 : 2.12 + spread * 7, -1 + spread * 3);
    cassette.rotation.set(.25 + Math.sin(idleTime * .47 + .8) * .10, -.32 - idleTime * turn / 25, -.28 + Math.sin(idleTime * .38 + 1.4) * .09);
    cassette.position.x += Math.sin(t * .38 + 1.2) * .09 * drift;
    cassette.position.y += Math.sin(t * .67 + .8) * .16 * drift;
    cassette.position.z += Math.sin(t * .29 + 1.8) * .14 * drift;
    cassette.scale.setScalar(scale * .85 * (1 - pass));
    ukulele.position.set(mobile ? -1.85 - spread * 5 : -.72 - spread * 8, mobile ? -2.7 - spread * 5 : -2.8 - spread * 7, -1.3 + spread * 2);
    ukulele.rotation.set(-.12 + Math.sin(idleTime * .39 + 2.6) * .075, .28 + idleTime * turn / 34, -.58 + Math.sin(idleTime * .32 + 2.2) * .08);
    ukulele.position.x += Math.sin(t * .32 + 3.2) * .10 * drift;
    ukulele.position.y += Math.sin(t * .58 + 2.5) * .18 * drift;
    ukulele.position.z += Math.sin(t * .26 + 3.5) * .10 * drift;
    ukulele.scale.setScalar(scale * .7 * (1 - pass));
    renderer.render(scene, camera);
  }
  requestAnimationFrame(draw);
}
