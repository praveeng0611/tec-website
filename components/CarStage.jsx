'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* ────────────────────────────────────────────────────────────────
   PART CATALOGUE  (content shown in the info panel)
   shell : body skin – fades in X-ray mode
   xray  : interior part – triggers X-ray fade of the shell on hover
   ──────────────────────────────────────────────────────────────── */
export const PARTS = [
  { id: 'roof', name: 'Roof & Sunroof Rails', shell: true, tec: true,
    desc: 'Roof skin panel with aluminium sunroof guide rails and mechanisms, engineered for low weight and a perfect glass seal.',
    specs: ['Aluminium guide rails', 'Skin panels', 'Mechanisms'] },
  { id: 'hood', name: 'Hood / Bonnet', shell: true, tec: true,
    desc: 'Large-format outer skin panel formed on our press lines, hemmed to the inner for crash-friendly stiffness.',
    specs: ['Skin panel stamping', 'Tool & fixture design', 'Hemming'] },
  { id: 'doorsF', name: 'Front Doors', shell: true, tec: true,
    desc: 'Door shells assembled from stamped outer and inner panels with a hot-stamped intrusion beam inside.',
    specs: ['BIW sheet metal', 'Hot-stamped beam', 'Robotic hemming'] },
  { id: 'doorsR', name: 'Rear Doors', shell: true, tec: true,
    desc: 'Precision-fit rear door assemblies, joined by spot welding, hemming and riveting for repeatable gaps.',
    specs: ['Resistance welding', 'Hemming & riveting', 'Checking fixtures'] },
  { id: 'fenders', name: 'Fenders & Quarter Panels', shell: true, tec: true,
    desc: 'Side body panels with deep-drawn wheel arches, formed from 270 to 1200 MPa steel with tight tolerances.',
    specs: ['Deep drawing', '270 to 1200 MPa', 'Progressive tools'] },
  { id: 'trunk', name: 'Trunk Lid', shell: true, tec: true,
    desc: 'Rear closure panel stamped and hemmed in-house, then CED coated for long-life corrosion protection.',
    specs: ['Stamping', 'Hemming', 'CED coating'] },
  { id: 'bumpers', name: 'Bumper Assemblies', shell: true, tec: false,
    desc: 'Front and rear bumper systems. Shown here for complete-vehicle context; they sit alongside the structural parts we build.',
    specs: ['Complete vehicle context'] },
  { id: 'glass', name: 'Windshield & Rear Glass', shell: true, tec: false,
    desc: 'Laminated windshield and rear glass. Shown for context; the roof and pillar structure we build is what carries them.',
    specs: ['Complete vehicle context'] },
  { id: 'pillars', name: 'Hot-Stamped Safety Cage', xray: true, tec: true,
    desc: 'A, B and C pillars with roof rails: the ultra-high-strength cage that protects occupants. Our hot stamping line forms them to 1200 MPa and above.',
    specs: ['Hot stamping', 'Up to 1200 MPa', 'Crash safety'] },
  { id: 'wheels', name: 'Wheels & Brakes', tec: false,
    desc: 'Wheel, tyre and brake assemblies. Shown for complete-vehicle context.',
    specs: ['Complete vehicle context'] },
  { id: 'seats', name: 'Seat Frames & Interior', xray: true, tec: true,
    desc: 'Seat frames and adjusting mechanisms, with wire-formed and tube-formed parts that carry comfort and safety loads.',
    specs: ['Seat frames', 'Mechanisms', 'Wire & tube forming'] },
  { id: 'engine', name: 'Powertrain Bay', xray: true, tec: false,
    desc: 'Engine bay components shown for context. Our structural and mounting parts surround and support this bay.',
    specs: ['Complete vehicle context'] },
  { id: 'tank', name: 'Fuel Tank', xray: true, tec: true,
    desc: 'Functional metal parts such as fuel tanks, formed and welded to strict leak-tightness and durability standards.',
    specs: ['Fuel tanks', 'Welding & brazing', 'Leak tested'] },
  { id: 'chassis', name: 'Floor Pan & Chassis', xray: true, tec: true,
    desc: 'The structural floor and rails every other part bolts to. Heavy panels, welded assemblies and checking fixtures from our tool rooms.',
    specs: ['Heavy panels', 'Welded assemblies', 'Checking fixtures'] },
  { id: 'lights', name: 'Lighting', tec: false,
    desc: 'Head and tail lamp units. Shown for complete-vehicle context.',
    specs: ['Complete vehicle context'] },
];

const THEMES = {
  blue: { accent: '#38BDF8', paint: '#2563C9', glow: 0x38bdf8 },
  fire: { accent: '#FF8A3D', paint: '#DC4A1F', glow: 0xff8a3d },
};

/* ── geometry helpers ── */
function profileGeo(pts, depth, bevel = 0.02) {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 24,
  });
  g.translate(0, 0, -depth / 2);
  return g;
}
function curve(p0, c, p1, n = 14) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    const t = i / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t;
    out.push([a * p0[0] + b * c[0] + d * p1[0], a * p0[1] + b * c[1] + d * p1[1]]);
  }
  return out;
}
function arch(xc, yc, r, n = 28) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI - (Math.PI * i) / n;
    out.push([xc + r * Math.cos(a), yc + r * Math.sin(a)]);
  }
  return out;
}
function quad(p0, p1, p2, p3) {
  const g = new THREE.BufferGeometry();
  const v = [...p0, ...p1, ...p2, ...p0, ...p2, ...p3];
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}
const rbox = (w, h, d, r = 0.03) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));

export default function CarStage() {
  const mountRef = useRef(null);
  const labelRef = useRef(null);
  const api = useRef({});
  const [hover, setHover] = useState(null);
  const [selected, setSelected] = useState(null);
  const [exploded, setExploded] = useState(false);
  const [xray, setXray] = useState(false);
  const [ready, setReady] = useState(false);

  const active = hover || selected;
  const info = PARTS.find((p) => p.id === active);

  // push UI state to the render loop
  useEffect(() => {
    api.current.ui = { hover, selected, exploded, xray };
  }, [hover, selected, exploded, xray]);

  const onHover = useCallback((id) => setHover(id), []);
  const onSelect = useCallback((id) => setSelected((s) => (s === id ? null : id)), []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* renderer / scene / camera */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab;outline:none';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minPolarAngle = 0.55;
    controls.maxPolarAngle = 1.52;
    controls.target.set(0, 1.15, 0);
    controls.autoRotate = !reduce;
    controls.autoRotateSpeed = 0.9;
    renderer.domElement.style.touchAction = 'pan-y';

    /* lights */
    scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x0b1730, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(5, 8, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0x6cc8ff, 2.4); rim.position.set(-7, 3, -5); scene.add(rim);
    const warm = new THREE.DirectionalLight(0xffb98a, 0.8); warm.position.set(-4, 2, 6); scene.add(warm);

    /* theme */
    const themeNow = () => (document.documentElement.classList.contains('fire') ? THEMES.fire : THEMES.blue);
    let theme = themeNow();
    const accent = new THREE.Color(theme.accent);

    /* materials */
    const paint = new THREE.MeshPhysicalMaterial({ color: theme.paint, metalness: 0.7, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.7 });
    const mk = (o) => new THREE.MeshStandardMaterial({ envMapIntensity: 1, ...o });
    const steel = mk({ color: 0x8b97a8, metalness: 0.9, roughness: 0.32 });
    const darkSteel = mk({ color: 0x2a3140, metalness: 0.85, roughness: 0.42 });
    const rubber = mk({ color: 0x14171d, metalness: 0.1, roughness: 0.85 });
    const chrome = mk({ color: 0xe9eef7, metalness: 1, roughness: 0.12 });
    const leather = mk({ color: 0x1d2330, metalness: 0.1, roughness: 0.6 });
    const trim = mk({ color: 0x0f131b, metalness: 0.3, roughness: 0.5 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x16243a, metalness: 0.7, roughness: 0.05, transparent: true, opacity: 0.55, side: THREE.DoubleSide, envMapIntensity: 1.6, depthWrite: false });
    glassMat.userData.glass = true;
    paint.userData.isPaint = true;
    const accentMat = mk({ color: accent, metalness: 0.4, roughness: 0.35, emissive: accent, emissiveIntensity: 0.3 });
    accentMat.userData.noGlow = true;
    accentMat.userData.isAccent = true;
    const headMat = mk({ color: 0xffffff, emissive: 0xdff3ff, emissiveIntensity: 1.8 });
    headMat.userData.noGlow = true;
    const tailMat = mk({ color: 0xff2b2b, emissive: 0xff1a1a, emissiveIntensity: 1.6 });
    tailMat.userData.noGlow = true;

    /* car + part registry */
    const car = new THREE.Group();
    car.position.y = 0.45; // leave room for the chassis to drop
    scene.add(car);
    const parts = {}; // id -> { items, spring:{x,v}, fade, edges, mats }
    const pickables = [];
    PARTS.forEach((p) => { parts[p.id] = { ...p, items: [], x: 1, v: 0, fade: 1, mats: new Set(), clones: new Map(), edges: [] }; });

    const add = (id, obj, ex = [0, 0, 0], rotY = 0) => {
      const part = parts[id];
      obj.userData.home = obj.position.clone();
      obj.userData.homeRot = obj.rotation.y;
      obj.userData.ex = new THREE.Vector3(...ex);
      obj.userData.exRot = rotY;
      part.items.push(obj);
      car.add(obj);
      obj.traverse((m) => {
        if (!m.isMesh) return;
        m.userData.part = id;
        pickables.push(m);
        let mat = part.clones.get(m.material);
        if (!mat) {
          mat = m.material.clone();
          mat.userData = { ...m.material.userData };
          part.clones.set(m.material, mat);
          part.mats.add(mat);
          if (mat.emissive && !mat.userData.noGlow) {
            mat.userData.baseEmissive = mat.emissive.clone();
            mat.userData.baseEI = mat.emissiveIntensity;
          }
          mat.userData.baseOpacity = mat.opacity;
        }
        m.material = mat;
        if (!m.userData.noEdge) {
          const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 38),
            new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0, depthWrite: false }));
          e.raycast = () => {};
          m.add(e);
          part.edges.push(e);
        }
      });
      return obj;
    };
    const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; };
    const bar = (a, b, t, mat) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      const len = A.distanceTo(B);
      const m = new THREE.Mesh(new THREE.BoxGeometry(t, len, t), mat);
      m.position.copy(A).add(B).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
      return m;
    };

    /* ───── CHASSIS ───── */
    {
      const g = new THREE.Group();
      g.add(mesh(profileGeo([[-2.05, 0.2], [2.05, 0.2], [2.1, 0.3], [2.1, 0.46], [-2.1, 0.46], [-2.1, 0.3]], 1.22, 0.03), darkSteel));
      [-0.52, 0.52].forEach((z) => g.add(mesh(rbox(4.1, 0.1, 0.09, 0.03), steel, 0, 0.5, z)));
      [-1.5, -0.55, 0.4, 1.45].forEach((x) => g.add(mesh(rbox(0.11, 0.07, 1.3, 0.025), steel, x, 0.5, 0)));
      [-1.5, 1.45].forEach((x) => { const ax = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.75, 20), chrome, x, 0.155, 0); ax.rotation.x = Math.PI / 2; g.add(ax); });
      g.add(mesh(rbox(1.3, 0.04, 0.9, 0.015), accentMat, 0.3, 0.472, 0));
      add('chassis', g, [0, -0.62, 0]);
    }

    /* ───── WHEELS ───── */
    const wheelXs = [1.45, -1.5];
    const makeWheel = () => {
      const w = new THREE.Group();
      const tireProfile = [[0.22, -0.12], [0.3, -0.127], [0.345, -0.095], [0.356, -0.04], [0.356, 0.04], [0.345, 0.095], [0.3, 0.127], [0.22, 0.12]].map(([r, y]) => new THREE.Vector2(r, y));
      const tire = new THREE.Mesh(new THREE.LatheGeometry(tireProfile, 56), rubber); tire.rotation.x = Math.PI / 2; w.add(tire);
      const rimG = new THREE.CylinderGeometry(0.235, 0.235, 0.2, 48, 1, true); const rimM = new THREE.Mesh(rimG, chrome); rimM.rotation.x = Math.PI / 2; w.add(rimM);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 48), darkSteel); disc.rotation.x = Math.PI / 2; disc.position.z = 0.0; w.add(disc);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const sp = new THREE.Mesh(rbox(0.05, 0.22, 0.035, 0.012), chrome);
        sp.position.set(Math.cos(a) * 0.115, Math.sin(a) * 0.115, 0.07);
        sp.rotation.z = a - Math.PI / 2; w.add(sp);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 32), chrome); hub.rotation.x = Math.PI / 2; hub.position.z = 0.08; w.add(hub);
      const cal = new THREE.Mesh(rbox(0.1, 0.17, 0.09, 0.02), accentMat); cal.position.set(0.15, 0.05, -0.04); w.add(cal);
      return w;
    };
    wheelXs.forEach((x) => [1, -1].forEach((s) => {
      const w = makeWheel();
      w.position.set(x, 0.356, 0.8 * s);
      if (s < 0) w.rotation.y = Math.PI;
      add('wheels', w, [0, 0, 1.2 * s]);
    }));

    /* ───── FENDERS & QUARTERS ───── */
    const front = [[0.9, 0.3], [1.03, 0.3], [1.03, 0.356], ...arch(1.45, 0.356, 0.42), [1.87, 0.356], [1.87, 0.3], [2.04, 0.3], [2.07, 0.78], ...curve([2.07, 0.78], [2.06, 0.89], [1.9, 0.9], 8), [0.9, 0.9]];
    const rear = [[-2.04, 0.3], [-1.92, 0.3], [-1.92, 0.356], ...arch(-1.5, 0.356, 0.42), [-1.08, 0.356], [-1.08, 0.3], [-1.04, 0.3], [-1.04, 0.9], [-1.9, 0.9], ...curve([-1.9, 0.9], [-2.06, 0.89], [-2.07, 0.78], 8)];
    [1, -1].forEach((s) => {
      add('fenders', mesh(profileGeo(front, 0.07, 0.03), paint, 0, 0, 0.885 * s), [0, 0.1, 0.62 * s]);
      add('fenders', mesh(profileGeo(rear, 0.07, 0.03), paint, 0, 0, 0.885 * s), [0, 0.1, 0.62 * s]);
    });

    /* ───── HOOD & TRUNK ───── */
    add('hood', mesh(profileGeo([[0.95, 0.88], [0.95, 0.985], ...curve([0.95, 0.985], [1.75, 1.0], [2.18, 0.89], 16), [2.2, 0.88]], 1.6, 0.03), paint), [0.7, 0.95, 0]);
    add('trunk', mesh(profileGeo([[-1.55, 0.88], [-1.55, 0.985], ...curve([-1.55, 0.985], [-2.0, 1.0], [-2.24, 0.9], 16), [-2.25, 0.88]], 1.6, 0.03), paint), [-0.7, 0.95, 0]);

    /* ───── DOORS (pivot at the front edge → they swing open) ───── */
    const makeDoor = (id, x0, x1, glassPts, side, withMirror) => {
      const pivot = new THREE.Group();
      pivot.position.set(x1, 0, 0.895 * side);
      const inner = new THREE.Group(); inner.position.x = -x1; pivot.add(inner);
      const w = x1 - x0;
      const panel = profileGeo([[x0, 0.3], [x1 - 0.03, 0.3], [x1, 0.36], [x1, 0.94], [x0, 0.94], [x0, 0.34]], 0.07, 0.025);
      inner.add(mesh(panel, paint));
      const gs = new THREE.Shape(); glassPts.forEach(([x, y], i) => (i ? gs.lineTo(x, y) : gs.moveTo(x, y))); gs.closePath();
      const glass = new THREE.Mesh(new THREE.ShapeGeometry(gs), glassMat); glass.userData.noEdge = true; inner.add(glass);
      inner.add(mesh(rbox(0.2, 0.028, 0.03, 0.012), chrome, x0 + w * 0.22, 0.86, 0.055 * side));
      inner.add(mesh(rbox(w * 0.86, 0.07, 0.045, 0.02), darkSteel, (x0 + x1) / 2, 0.55, -0.05 * side)); // hot-stamped beam
      if (withMirror) inner.add(mesh(rbox(0.1, 0.09, 0.16, 0.035), paint, x1 - 0.18, 1.02, 0.12 * side));
      add(id, pivot, [0, 0, 0.12 * side], 0.95 * side);
    };
    [1, -1].forEach((s) => {
      makeDoor('doorsF', -0.06, 0.9, [[-0.02, 0.94], [0.88, 0.94], [0.5, 1.4], [-0.02, 1.4]], s, true);
      makeDoor('doorsR', -1.04, -0.1, [[-1.02, 0.94], [-0.12, 0.94], [-0.12, 1.4], [-1.2, 1.4]], s, false);
    });

    /* ───── ROOF ───── */
    {
      const g = new THREE.Group();
      const sh = new THREE.Shape(); const w = 1.78, d = 1.56, r = 0.18;
      sh.moveTo(-w / 2 + r, -d / 2); sh.lineTo(w / 2 - r, -d / 2); sh.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
      sh.lineTo(w / 2, d / 2 - r); sh.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); sh.lineTo(-w / 2 + r, d / 2);
      sh.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); sh.lineTo(-w / 2, -d / 2 + r); sh.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 16 });
      geo.rotateX(-Math.PI / 2);
      g.add(mesh(geo, paint, -0.37, 1.4, 0));
      const sun = mesh(rbox(0.82, 0.02, 0.82, 0.01), mk({ color: 0x0b1220, metalness: 0.9, roughness: 0.08 }), -0.4, 1.475, 0); g.add(sun);
      [-0.47, 0.47].forEach((z) => g.add(mesh(rbox(1.0, 0.03, 0.04, 0.012), chrome, -0.4, 1.462, z)));
      add('roof', g, [0, 1.45, 0]);
    }

    /* ───── PILLARS / SAFETY CAGE ───── */
    {
      const g = new THREE.Group();
      [1, -1].forEach((s) => {
        g.add(bar([0.95, 0.96, 0.8 * s], [0.52, 1.39, 0.8 * s], 0.075, darkSteel));
        g.add(bar([-0.08, 0.95, 0.83 * s], [-0.08, 1.39, 0.8 * s], 0.08, darkSteel));
        g.add(bar([-1.08, 0.95, 0.82 * s], [-1.25, 1.39, 0.8 * s], 0.075, darkSteel));
        g.add(bar([0.52, 1.385, 0.8 * s], [-1.25, 1.385, 0.8 * s], 0.06, steel));
      });
      g.add(bar([0.52, 1.385, -0.8], [0.52, 1.385, 0.8], 0.055, steel));
      g.add(bar([-1.25, 1.385, -0.8], [-1.25, 1.385, 0.8], 0.055, steel));
      g.add(bar([-0.35, 1.385, -0.8], [-0.35, 1.385, 0.8], 0.045, steel));
      add('pillars', g, [0, 0.72, 0]);
    }

    /* ───── GLASS ───── */
    {
      const g = new THREE.Group();
      const ws = new THREE.Mesh(quad([0.95, 1.0, -0.76], [0.95, 1.0, 0.76], [0.52, 1.4, 0.76], [0.52, 1.4, -0.76]), glassMat);
      const rg = new THREE.Mesh(quad([-1.58, 0.97, 0.74], [-1.58, 0.97, -0.74], [-1.25, 1.4, -0.74], [-1.25, 1.4, 0.74]), glassMat);
      ws.userData.noEdge = true; rg.userData.noEdge = true; g.add(ws, rg);
      add('glass', g, [0, 1.05, 0]);
    }

    /* ───── BUMPERS ───── */
    {
      const fb = new THREE.Group();
      fb.add(mesh(profileGeo([[1.98, 0.2], [2.2, 0.2], ...curve([2.2, 0.2], [2.36, 0.22], [2.37, 0.42], 8), [2.37, 0.62], ...curve([2.37, 0.62], [2.36, 0.76], [2.2, 0.78], 8), [1.98, 0.78]], 1.76, 0.05), paint));
      fb.add(mesh(rbox(0.05, 0.13, 0.9, 0.02), trim, 2.4, 0.5, 0));
      fb.add(mesh(rbox(0.16, 0.04, 1.2, 0.015), steel, 2.3, 0.24, 0));
      add('bumpers', fb, [1.1, 0, 0]);
      const rb = new THREE.Group();
      rb.add(mesh(profileGeo([[-1.98, 0.2], [-2.2, 0.2], ...curve([-2.2, 0.2], [-2.36, 0.22], [-2.37, 0.42], 8), [-2.37, 0.62], ...curve([-2.37, 0.62], [-2.36, 0.76], [-2.2, 0.78], 8), [-1.98, 0.78]], 1.76, 0.05), paint));
      rb.add(mesh(rbox(0.16, 0.04, 1.2, 0.015), steel, -2.3, 0.24, 0));
      add('bumpers', rb, [-1.1, 0, 0]);
    }

    /* ───── LIGHTS ───── */
    [1, -1].forEach((s) => {
      add('lights', mesh(rbox(0.1, 0.07, 0.4, 0.03), headMat, 2.4, 0.66, 0.6 * s), [0.7, 0.25, 0.2 * s]);
      add('lights', mesh(rbox(0.1, 0.07, 0.4, 0.03), tailMat, -2.4, 0.66, 0.6 * s), [-0.7, 0.25, 0.2 * s]);
    });

    /* ───── ENGINE BAY ───── */
    {
      const g = new THREE.Group();
      g.add(mesh(rbox(0.72, 0.34, 0.6, 0.05), darkSteel, 1.45, 0.66, 0));
      g.add(mesh(rbox(0.6, 0.06, 0.5, 0.02), accentMat, 1.45, 0.855, 0));
      for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 16), chrome, 1.25 + i * 0.134, 0.9, 0));
      const tr = mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.62, 32), steel, 0.98, 0.62, 0); tr.rotation.z = Math.PI / 2; g.add(tr);
      g.add(mesh(rbox(0.08, 0.42, 0.95, 0.025), trim, 2.0, 0.64, 0));
      g.add(mesh(rbox(0.3, 0.2, 0.26, 0.04), steel, 1.65, 0.58, 0.44));
      add('engine', g, [0.9, 0.9, 0]);
    }

    /* ───── FUEL TANK ───── */
    {
      const g = new THREE.Group();
      g.add(mesh(rbox(0.85, 0.28, 1.0, 0.1), steel, -1.78, 0.62, 0));
      [-1.58, -1.98].forEach((x) => g.add(mesh(rbox(0.04, 0.32, 1.04, 0.015), accentMat, x, 0.62, 0)));
      g.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 16), chrome, -1.55, 0.82, 0.38));
      add('tank', g, [-0.8, 0.95, 0]);
    }

    /* ───── SEATS & INTERIOR ───── */
    {
      const g = new THREE.Group();
      const seat = (x, z, wd, back) => {
        const s = new THREE.Group();
        s.add(mesh(rbox(0.55, 0.14, wd, 0.05), leather, x, 0.6, z));
        const b = mesh(rbox(0.13, 0.62, wd, 0.05), leather, x - 0.27, 0.93, z); b.rotation.z = 0.16; s.add(b);
        const stripe = mesh(rbox(0.02, 0.5, wd * 0.5, 0.005), accentMat, x - 0.2, 0.93, z); stripe.rotation.z = 0.16; s.add(stripe);
        s.add(mesh(rbox(0.5, 0.03, 0.06, 0.01), steel, x, 0.52, z));
        if (back) { const hr = mesh(rbox(0.11, 0.15, 0.22, 0.04), leather, x - 0.32, 1.32, z); hr.rotation.z = 0.16; s.add(hr); }
        return s;
      };
      [0.4, -0.4].forEach((z) => g.add(seat(0.3, z, 0.52, true)));
      g.add(seat(-0.62, 0, 1.36, false));
      [-0.45, 0, 0.45].forEach((z) => { const hr = mesh(rbox(0.11, 0.15, 0.24, 0.04), leather, -0.94, 1.3, z); hr.rotation.z = 0.16; g.add(hr); });
      g.add(mesh(rbox(0.3, 0.24, 1.55, 0.06), trim, 0.82, 0.83, 0));
      const sw = mesh(new THREE.TorusGeometry(0.15, 0.022, 16, 40), trim, 0.6, 1.0, 0.4); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.35; g.add(sw);
      g.add(mesh(rbox(0.05, 0.05, 0.05, 0.01), accentMat, 0.6, 1.0, 0.4));
      add('seats', g, [0, 0.85, 0]);
    }

    /* ───── STAGE: floor rings, glow, particles ───── */
    const floor = new THREE.Group(); scene.add(floor);
    const ringMats = [];
    [3.3, 4.2, 5.2, 6.4].forEach((r, i) => {
      const m = new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.28 - i * 0.05, side: THREE.DoubleSide, depthWrite: false });
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.012 + i * 0.004, 160), m); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.002; floor.add(ring); ringMats.push(m);
    });
    const glowTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
      const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const glowMat = new THREE.MeshBasicMaterial({ map: glowTex, color: accent, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), glowMat); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.001; floor.add(glow);
    const shadowMat = new THREE.MeshBasicMaterial({ map: glowTex, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 3.0), shadowMat); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.004; floor.add(shadow);

    const N = 260; const pg = new THREE.BufferGeometry(); const pp = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 6; pp[i * 3] = Math.cos(a) * r; pp[i * 3 + 1] = Math.random() * 4.5; pp[i * 3 + 2] = Math.sin(a) * r; }
    pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    const pMat = new THREE.PointsMaterial({ color: accent, size: 0.035, transparent: true, opacity: 0.7, depthWrite: false, sizeAttenuation: true });
    const points = new THREE.Points(pg, pMat); scene.add(points);

    /* theme switching */
    const applyTheme = () => {
      theme = themeNow(); accent.set(theme.accent);
      Object.values(parts).forEach((p) => p.mats.forEach((m) => {
        if (m.userData.isPaint) m.color.set(theme.paint);
        if (m.userData.isAccent) { m.color.set(accent); m.emissive.set(accent); }
      }));
      ringMats.forEach((m) => m.color.set(accent)); glowMat.color.set(accent); pMat.color.set(accent);
      Object.values(parts).forEach((p) => p.edges.forEach((e) => e.material.color.set(accent)));
    };
    const mo = new MutationObserver(applyTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    /* sizing */
    let baseDist = 9, curDist = 9;
    const resize = () => {
      const w = mount.clientWidth || 1, h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      const fit = Math.max(8.6, 12.4 / Math.min(1.6, camera.aspect + 0.15)); baseDist = fit;
      const dir = camera.position.clone().sub(controls.target);
      if (dir.lengthSq() < 0.01) dir.set(0.8, 0.42, 1);
      dir.normalize().multiplyScalar(fit);
      camera.position.copy(controls.target).add(dir);
    };
    camera.position.set(6.2, 3.4, 7.2);
    resize();
    const ro = new ResizeObserver(resize); ro.observe(mount);

    /* picking */
    const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2(); let ptr = null; let down = null; let hoverId = null; let pend = { id: null, t: 0 };
    const pick = () => {
      if (!ptr) return null;
      ndc.set(ptr.x, ptr.y); ray.setFromCamera(ndc, camera);
      const hits = ray.intersectObjects(pickables, false);
      for (const h of hits) { const p = parts[h.object.userData.part]; if (p.shell && p.fade < 0.6) continue; return p.id; }
      return null;
    };
    const setPtr = (e) => { const r = renderer.domElement.getBoundingClientRect(); ptr = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }; };
    const dom = renderer.domElement;
    const onMove = (e) => { if (e.pointerType === 'touch') return; setPtr(e); };
    const onLeave = () => { ptr = null; };
    const onDown = (e) => { down = { x: e.clientX, y: e.clientY }; dom.style.cursor = 'grabbing'; };
    const onUp = (e) => {
      dom.style.cursor = hoverId ? 'pointer' : 'grab';
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) {
        setPtr(e); const id = pick(); if (id) setSelected((s) => (s === id ? null : id)); else setSelected(null);
      }
      down = null;
    };
    dom.addEventListener('pointermove', onMove); dom.addEventListener('pointerleave', onLeave);
    dom.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp);

    /* visibility + intro */
    let visible = false; let introStart = null; let introDone = reduce;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && introStart === null && !reduce) introStart = performance.now(); }, { threshold: 0.2 });
    io.observe(mount);

    /* animation */
    const tmpBox = new THREE.Box3(); const tmpV = new THREE.Vector3();
    const clock = new THREE.Clock(); let raf; let lastReady = false;
    api.current.ui = { hover: null, selected: null, exploded: false, xray: false };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.033);
      const ui = api.current.ui;

      // intro assembly: starts fully exploded, collapses over 2.4s
      let intro = 0;
      if (!introDone) {
        if (introStart === null) intro = 1; else { const k = Math.min(1, (performance.now() - introStart - 250) / 2400); intro = k <= 0 ? 1 : 1 - (1 - Math.pow(1 - k, 3)); if (k >= 1) introDone = true; }
      }
      if (!lastReady && introStart !== null) { lastReady = true; setReady(true); }

      // hover
      const picked = pick();
      const now = performance.now();
      if (picked !== pend.id) pend = { id: picked, t: now };
      // hover intent: wait briefly before popping, linger briefly before releasing
      if (pend.id !== hoverId && now - pend.t > (pend.id ? 140 : 280)) { hoverId = pend.id; api.current.setHover(hoverId); dom.style.cursor = hoverId ? 'pointer' : 'grab'; }
      const focus = ui.hover || ui.selected;
      controls.autoRotate = !reduce && !focus && !ui.exploded;

      // x-ray state
      const fp = parts[focus];
      const wantXray = ui.xray || (fp && fp.xray);

      Object.values(parts).forEach((p) => {
        // explode spring
        let target = ui.exploded ? 1 : 0;
        if (focus === p.id) target = 1;
        target = Math.max(target, intro);
        const k = 30, c = 9.5;
        const steps = 2; const h = dt / steps;
        for (let s = 0; s < steps; s++) { p.v += ((target - p.x) * k - p.v * c) * h; p.x += p.v * h; }
        p.items.forEach((o) => {
          o.position.copy(o.userData.home).addScaledVector(o.userData.ex, p.x);
          o.rotation.y = o.userData.homeRot + o.userData.exRot * p.x;
        });
        // glow & edges
        const gk = focus === p.id ? 1 : 0;
        p.glow = (p.glow || 0) + (gk - (p.glow || 0)) * Math.min(1, dt * 4.5);
        p.mats.forEach((m) => {
          if (m.userData.baseEmissive) { m.emissive.copy(m.userData.baseEmissive).lerp(accent, p.glow * 0.3); m.emissiveIntensity = m.userData.baseEI + p.glow * 0.3; }
        });
        p.edges.forEach((e) => { e.material.opacity = p.glow * 0.9; e.visible = p.glow > 0.01; });
        // x-ray fade for shell
        if (p.shell) {
          const tf = wantXray && !ui.exploded ? 0.1 : 1;
          p.fade += (tf - p.fade) * Math.min(1, dt * 8);
          p.mats.forEach((m) => {
            if (m.userData.glass) { m.opacity = m.userData.baseOpacity * (0.25 + 0.75 * p.fade); return; }
            const trans = p.fade < 0.995; if (m.transparent !== trans) { m.transparent = trans; m.depthWrite = !trans || p.fade > 0.5; m.needsUpdate = true; }
            m.opacity = p.fade;
          });
        }
      });

      // floor & particles
      floor.rotation.y += dt * 0.05;
      points.rotation.y += dt * 0.03;

      // floating label
      const lab = labelRef.current;
      if (lab) {
        if (focus && parts[focus]) {
          tmpBox.makeEmpty(); parts[focus].items.forEach((o) => tmpBox.expandByObject(o));
          tmpBox.getCenter(tmpV); tmpV.y = tmpBox.max.y;
          tmpV.project(camera);
          const w = mount.clientWidth, h = mount.clientHeight;
          const x = (tmpV.x * 0.5 + 0.5) * w, y = (-tmpV.y * 0.5 + 0.5) * h;
          lab.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -140%)`;
          lab.style.opacity = tmpV.z < 1 ? '1' : '0';
        } else lab.style.opacity = '0';
      }

      const big = ui.exploded || intro > 0.05;
      const wantD = baseDist * (big ? 1.38 : 1);
      controls.target.y += ((big ? 1.5 : 1.15) - controls.target.y) * Math.min(1, dt * 3.2);
      curDist += (wantD - curDist) * Math.min(1, dt * 3.2);
      controls.minDistance = curDist; controls.maxDistance = curDist;
      controls.update();
      renderer.render(scene, camera);
    };
    api.current.setHover = (v) => setHover(v);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect();
      dom.removeEventListener('pointermove', onMove); dom.removeEventListener('pointerleave', onLeave);
      dom.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp);
      controls.dispose();
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
      glowTex.dispose(); pmrem.dispose(); renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, []);

  /* ── UI ── */
  const accentText = 'text-tec-cyan';
  const Card = (
    <div className="rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md p-5 min-h-[168px]">
      {info ? (
        <>
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full border ${info.tec ? 'border-tec-cyan/60 text-tec-cyan bg-tec-cyan/10' : 'border-white/20 text-white/60'}`}>
              {info.tec ? 'Made by TEC' : 'Vehicle context'}
            </span>
          </div>
          <h3 className="text-white font-bold text-lg leading-snug mb-2">{info.name}</h3>
          <p className="text-blue-100/70 text-[13px] leading-relaxed mb-3">{info.desc}</p>
          <div className="flex flex-wrap gap-1.5">
            {info.specs.map((s) => (<span key={s} className="text-[11px] text-white/80 bg-white/10 rounded-full px-2.5 py-1">{s}</span>))}
          </div>
        </>
      ) : (
        <>
          <div className={`text-[10px] font-bold tracking-[0.2em] uppercase mb-2 ${accentText}`}>Interactive 3D</div>
          <h3 className="text-white font-bold text-lg leading-snug mb-2">Explore every component</h3>
          <p className="text-blue-100/70 text-[13px] leading-relaxed">Hover any part of the car to pop it out, click to hold it, and drag to rotate. Parts marked <span className="text-tec-cyan font-semibold">Made by TEC</span> are what we build.</p>
        </>
      )}
    </div>
  );

  const List = (
    <div className="flex flex-wrap lg:flex-col lg:flex-nowrap gap-1.5 lg:max-h-[330px] lg:overflow-y-auto lg:pr-1 [scrollbar-width:thin]">
      {PARTS.map((p) => {
        const on = active === p.id;
        return (
          <button key={p.id} type="button"
            onMouseEnter={() => onHover(p.id)} onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(p.id)} onBlur={() => onHover(null)}
            onClick={() => onSelect(p.id)}
            className={`group flex items-center gap-2.5 text-left rounded-xl border px-3 py-2 text-[13px] transition-all ${on ? 'border-tec-cyan bg-tec-cyan/15 text-white' : 'border-white/10 bg-white/[0.04] text-blue-100/80 hover:border-white/30 hover:bg-white/10'}`}>
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${p.tec ? 'bg-tec-cyan' : 'bg-white/30'}`} />
            <span className="leading-tight">{p.name}</span>
          </button>
        );
      })}
    </div>
  );

  const Btn = ({ on, onClick, children }) => (
    <button type="button" onClick={onClick}
      className={`px-3.5 py-2 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase border backdrop-blur-md transition-all ${on ? 'bg-tec-cyan text-tec-navy border-tec-cyan shadow-[0_0_24px_rgba(56,189,248,0.45)]' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}>
      {children}
    </button>
  );

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[radial-gradient(ellipse_at_50%_35%,#16355f_0%,#0b1a33_55%,#060d1c_100%)]">
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
      <div className="relative grid lg:grid-cols-[1fr_320px]">
        {/* 3D canvas */}
        <div className="relative h-[430px] sm:h-[520px] lg:h-[640px]">
          <div ref={mountRef} className="absolute inset-0" />
          {!ready && (<div className="absolute inset-0 flex items-center justify-center text-blue-100/60 text-xs tracking-[0.3em] uppercase pointer-events-none">Loading 3D</div>)}
          <div ref={labelRef} className="pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-500 z-10">
            <div className="px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider text-tec-navy bg-tec-cyan shadow-[0_0_28px_rgba(56,189,248,0.6)] whitespace-nowrap">{info ? info.name : ''}</div>
            <div className="mx-auto w-px h-5 bg-tec-cyan/80" />
          </div>
          <div className="absolute left-4 top-4 flex items-center gap-2 pointer-events-none">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tec-cyan opacity-70" /><span className="relative inline-flex rounded-full h-2 w-2 bg-tec-cyan" /></span>
            <span className="text-[11px] tracking-[0.25em] uppercase text-blue-100/70">Live 3D · drag to rotate</span>
          </div>
          <div className="absolute left-4 bottom-4 flex flex-wrap gap-2 z-10">
            <Btn on={exploded} onClick={() => setExploded((v) => !v)}>{exploded ? 'Assemble' : 'Explode view'}</Btn>
            <Btn on={xray} onClick={() => setXray((v) => !v)}>X-ray</Btn>
            {(selected || hover) && <Btn on={false} onClick={() => { setSelected(null); setHover(null); }}>Reset</Btn>}
          </div>
        </div>
        {/* side panel */}
        <div className="relative p-4 lg:p-5 lg:border-l border-white/10 flex flex-col gap-4 bg-black/10">
          {Card}
          <div>
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-blue-100/50 mb-2">Components</div>
            {List}
          </div>
        </div>
      </div>
    </div>
  );
}
