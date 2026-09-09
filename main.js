import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- scroll reveal ---------- */
function setupReveal() {
  if (REDUCED) return;
  const els = Array.from(document.querySelectorAll('[data-reveal]'));
  els.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition =
      'opacity 0.7s cubic-bezier(0.2,0.7,0.2,1), transform 0.7s cubic-bezier(0.2,0.7,0.2,1)';
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.opacity = '1';
        e.target.style.transform = 'none';
        io.unobserve(e.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- 3D card tilt ---------- */
function setupTilt() {
  const max = 7;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.style.transition = 'transform 0.35s cubic-bezier(0.2,0.7,0.2,1), border-color 0.4s ease';
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transition = 'transform 0.08s linear, border-color 0.4s ease';
      card.style.transform =
        'perspective(1200px) rotateY(' + (px * max).toFixed(2) + 'deg) rotateX(' +
        (-py * max).toFixed(2) + 'deg) translateY(-4px)';
    });
    card.addEventListener('pointerleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.2,0.7,0.2,1), border-color 0.4s ease';
      card.style.transform = 'none';
    });
  });
}

/* ---------- flowing workflow lanes (three.js) ---------- */
function initFlow() {
  const host = document.getElementById('stage');
  if (!host) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    host.style.background =
      'radial-gradient(60% 50% at 50% 45%, oklch(0.4 0.09 190 / 0.45), transparent 70%)';
    return;
  }

  const ACCENT = new THREE.Color('#5ff7e4');
  const HOT = new THREE.Color('#ffffff');
  const BASE = new THREE.Color(0x123033);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x04070a, 22, 62);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
  camera.position.set(0, 0, 20);

  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xa8f2ea, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(5, 7, 10);
  scene.add(key);
  const rim = new THREE.PointLight(ACCENT, 44, 70);
  rim.position.set(-8, -4, 8);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);

  const SPAN = 46;
  const NODES_PER_LANE = 9;
  const laneDefs = [
    { y: 7.2, z: -12, speed: 1.5, scale: 0.75 },
    { y: 4.2, z: -6, speed: 2.1, scale: 0.9 },
    { y: 1.1, z: 1, speed: 2.8, scale: 1.05 },
    { y: -2.2, z: -3, speed: 2.4, scale: 0.95 },
    { y: -5.4, z: -9, speed: 1.8, scale: 0.82 },
    { y: -8.4, z: -15, speed: 1.3, scale: 0.7 }
  ];

  const geos = [
    new THREE.BoxGeometry(0.62, 0.62, 0.62),
    new THREE.IcosahedronGeometry(0.42, 1),
    new THREE.OctahedronGeometry(0.46, 0),
    new THREE.CylinderGeometry(0.34, 0.34, 0.5, 6)
  ];
  const shellGeo = new THREE.IcosahedronGeometry(0.78, 1);
  const packetGeo = new THREE.SphereGeometry(0.085, 10, 10);
  const packetMat = new THREE.MeshBasicMaterial({ color: HOT });

  const lanes = laneDefs.map((def, li) => {
    const group = new THREE.Group();
    group.position.set(0, def.y, def.z);
    world.add(group);

    const nodes = [];
    for (let i = 0; i < NODES_PER_LANE; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x123033,
        roughness: 0.3,
        metalness: 0.55,
        emissive: ACCENT.clone(),
        emissiveIntensity: 0.42
      });
      const mesh = new THREE.Mesh(geos[(i + li) % geos.length], mat);
      const shell = new THREE.Mesh(
        shellGeo,
        new THREE.MeshBasicMaterial({
          color: ACCENT,
          wireframe: true,
          transparent: true,
          opacity: 0.16
        })
      );
      mesh.scale.setScalar(def.scale);
      shell.scale.setScalar(def.scale * 0.9);
      group.add(mesh, shell);
      nodes.push({
        mesh,
        shell,
        mat,
        x: -SPAN / 2 + (i * SPAN) / NODES_PER_LANE,
        wob: Math.random() * Math.PI * 2,
        push: new THREE.Vector3(),
        heat: 0
      });
    }

    const linePos = new Float32Array(NODES_PER_LANE * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    const lines = new THREE.LineSegments(
      lineGeo,
      new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.34 })
    );
    group.add(lines);

    const packets = [];
    for (let p = 0; p < 3; p++) {
      const m = new THREE.Mesh(packetGeo, packetMat);
      m.scale.setScalar(def.scale);
      group.add(m);
      packets.push({
        mesh: m,
        seg: Math.floor(Math.random() * (NODES_PER_LANE - 1)),
        t: Math.random()
      });
    }

    return { def, group, nodes, lines, lineGeo, linePos, packets };
  });

  // dust
  const DUST = 520;
  const dustPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 60;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 30;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 34;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ color: ACCENT, size: 0.06, transparent: true, opacity: 0.55 })
  );
  world.add(dust);

  const resize = () => {
    const r = host.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = Math.max(0.2, r.width / Math.max(1, r.height));
    camera.fov = r.width < 780 ? 66 : 50;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  // cursor → world point on the z = 0 plane
  const cursor = new THREE.Vector3(0, 0, 0);
  const cursorTarget = new THREE.Vector3(0, 0, 0);
  let parX = 0, parY = 0, tgtX = 0, tgtY = 0, active = 0;

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / innerWidth) * 2 - 1;
    const ny = -((e.clientY / innerHeight) * 2 - 1);
    const dist = camera.position.z;
    const h = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist;
    const w = h * camera.aspect;
    cursorTarget.set((nx * w) / 2, (ny * h) / 2, 0);
    tgtX = nx * 0.16;
    tgtY = ny * 0.1;
    active = 1;
  });

  const clock = new THREE.Clock();
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), delta = new THREE.Vector3();
  const R = 5.6; // cursor influence radius
  let raf = 0;
  let visible = true;

  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible) {
      clock.getDelta(); // discard the paused interval
      raf = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(raf);
    }
  });

  function tick() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsedTime();

    cursor.lerp(cursorTarget, 0.12);
    parX += (tgtX - parX) * 0.05;
    parY += (tgtY - parY) * 0.05;
    world.rotation.y = parX;
    world.rotation.x = -parY;
    world.position.x = -parX * 3;

    lanes.forEach((lane) => {
      const { nodes, def } = lane;
      const speed = REDUCED ? def.speed * 0.25 : def.speed;

      nodes.forEach((n, i) => {
        n.x += speed * dt;
        if (n.x > SPAN / 2) n.x -= SPAN;

        const wobY = Math.sin(t * 0.7 + n.wob) * 0.22;
        const wobZ = Math.cos(t * 0.5 + n.wob) * 0.22;

        // cursor repulsion in world space
        tmpA.set(n.x, def.y + wobY, def.z + wobZ);
        tmpA.applyMatrix4(world.matrixWorld);
        delta.subVectors(tmpA, cursor);
        const d = delta.length();
        let strength = 0;
        if (d < R && active) {
          strength = (1 - d / R) * (1 - d / R);
          delta.normalize().multiplyScalar(strength * 2.4);
          n.push.lerp(delta, 0.16);
        } else {
          n.push.lerp(tmpB.set(0, 0, 0), 0.07);
        }
        n.heat += (strength - n.heat) * 0.12;

        n.mesh.position.set(n.x + n.push.x, wobY + n.push.y, wobZ + n.push.z * 0.5);
        n.shell.position.copy(n.mesh.position);
        n.mesh.rotation.y = t * 0.4 + i;
        n.mesh.rotation.x = t * 0.25;
        n.shell.rotation.y = -t * 0.3 + i;

        n.mat.emissiveIntensity = 0.42 + n.heat * 2.6;
        n.mat.color.lerpColors(BASE, HOT, n.heat * 0.35);
        n.shell.material.opacity = 0.26 + n.heat * 0.55;
        n.mesh.scale.setScalar(def.scale * (1 + n.heat * 0.35));
        n.shell.scale.setScalar(def.scale * 0.9 * (1 + n.heat * 0.5));
      });

      // connect consecutive nodes, collapsing the wrap seam
      const sorted = nodes.slice().sort((a, b) => a.x - b.x);
      for (let i = 0; i < sorted.length; i++) {
        const a = sorted[i];
        const b = sorted[(i + 1) % sorted.length];
        const wrap = i === sorted.length - 1;
        const o = i * 6;
        lane.linePos[o] = a.mesh.position.x;
        lane.linePos[o + 1] = a.mesh.position.y;
        lane.linePos[o + 2] = a.mesh.position.z;
        lane.linePos[o + 3] = wrap ? a.mesh.position.x : b.mesh.position.x;
        lane.linePos[o + 4] = wrap ? a.mesh.position.y : b.mesh.position.y;
        lane.linePos[o + 5] = wrap ? a.mesh.position.z : b.mesh.position.z;
      }
      lane.lineGeo.attributes.position.needsUpdate = true;
      lane.lines.material.opacity = 0.3 + Math.sin(t * 0.6 + def.y) * 0.06;

      lane.packets.forEach((p) => {
        p.t += dt * (0.55 + def.speed * 0.12);
        if (p.t >= 1) {
          p.t = 0;
          p.seg = (p.seg + 1) % (sorted.length - 1);
        }
        const a = sorted[p.seg];
        const b = sorted[p.seg + 1] || sorted[0];
        tmpA.copy(a.mesh.position);
        tmpB.copy(b.mesh.position);
        p.mesh.position.lerpVectors(tmpA, tmpB, p.t);
        p.mesh.scale.setScalar(def.scale * (0.7 + Math.sin(p.t * Math.PI) * 0.9));
      });
    });

    dust.rotation.y = t * 0.01;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }

  tick();
}

setupReveal();
setupTilt();
initFlow();
