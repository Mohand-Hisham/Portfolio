import * as THREE from "three";
import { createPage } from "./model";

const mix = (a, b, amount) => a + (b - a) * amount;
const clamp01 = (value) => Math.max(0, Math.min(1, value));

/** 0 before `from`, 1 after `to`, and eased in between. */
export const ramp = (value, from, to) => {
  const x = clamp01((value - from) / (to - from));
  return x * x * (3 - 2 * x);
};

// When each piece is in front of the camera. The texts in Showcase use it too.
export const TURNS = {
  login: [0.35, 0.48],
  price: [0.48, 0.61],
  sizes: [0.61, 0.74],
  bag: [0.74, 0.87],
};

// How the page stands at each moment of the scroll. `turn` and `tilt` are its
// angles, `away` puts it behind the piece in front, and `width` and `height`
// are what has to fit.
const POSES = [
  { at: 0.0, turn: 0.46, tilt: 0.12, away: 0, width: 3.35, height: 2.6 },
  { at: 0.06, turn: 0.46, tilt: 0.12, away: 0, width: 3.35, height: 2.6 },
  { at: 0.22, turn: 0.66, tilt: 0.36, away: 0, width: 3.45, height: 3.1 },
  { at: 0.33, turn: 0.52, tilt: 0.36, away: 0, width: 3.45, height: 3.1 },
  { at: 0.4, turn: 0.45, tilt: 0.2, away: 1, width: 2.9, height: 2.75 },
  { at: 0.86, turn: 0.05, tilt: 0.2, away: 1, width: 2.9, height: 2.75 },
  { at: 0.93, turn: 0.36, tilt: 0.1, away: 0, width: 3.4, height: 2.6 },
  { at: 1.0, turn: 0.26, tilt: 0.1, away: 0, width: 3.4, height: 2.6 },
];

const poseAt = (t) => {
  const next = POSES.findIndex(({ at }) => at > t);
  if (next < 1) return POSES[next === 0 ? 0 : POSES.length - 1];
  const [a, b] = [POSES[next - 1], POSES[next]];
  const amount = ramp(t, a.at, b.at);
  return Object.fromEntries(Object.keys(a).map((key) => [key, mix(a[key], b[key], amount)]));
};

const FOV = 28;
const SPREAD = 2 * Math.tan((FOV * Math.PI) / 360);
// Below the lg size of Tailwind the text is above the page.
const isStacked = () => window.innerWidth < 1024;

// It needs this much there, in px:
// more for the first and last text than for the short ones between them.
const TEXT = [335, 215];

// A dark studio with soft lights, for the edges.
export const makeStudio = (renderer) => {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color("#0a0a0d");
  const light = (color, power, size, position) => {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(power),
        side: THREE.DoubleSide,
      }),
    );
    panel.position.set(...position);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  };
  light("#ffffff", 9, [9, 3.5], [-1, 7, 1]);
  light("#e6ebff", 10, [2, 8], [-8, 1, 2]);
  light("#ff2a5f", 16, [2.4, 8], [8, -1, 1]);
  light("#ff2a5f", 9, [9, 2], [2, -7, 2]);
  const generator = new THREE.PMREMGenerator(renderer);
  const { texture } = generator.fromScene(studio, 0.02);
  generator.dispose();
  return texture;
};

export const createScene = (canvas, { screens, font, onReady, onPlace }) => {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.environment = makeStudio(renderer);
  const key = new THREE.DirectionalLight("#ffffff", 1.6);
  key.position.set(-2.2, 4.5, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -2.8, right: 2.8, top: 2.8, bottom: -2.8, near: 1, far: 14 });
  key.shadow.normalBias = 0.01;
  key.shadow.radius = 5;
  scene.add(key);

  const { page, front, back, shadow, parts, cardHeight } = createPage(font);
  scene.add(page, ...parts.map(({ root }) => root));
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);

  let width = 1;
  let height = 1;
  let t = 0;
  let isWaiting = false;
  let isGone = false;
  const pointer = { x: 0, y: 0 };

  // Which project is on the page: -1 is the page that comes apart.
  let shown = -1;
  let spin = 0;
  let turning = 0;
  let isWhole = true;

  const spot = new THREE.Vector3();
  const focusAngle = new THREE.Quaternion();
  const euler = new THREE.Euler();

  const draw = () => {
    isWaiting = false;
    if (isGone) return;
    const isTall = isStacked();
    const pose = poseAt(t);
    const open = ramp(t, 0.07, 0.22) * (1 - ramp(t, 0.88, 0.94));
    const { away } = pose;

    // The free part of the screen, next to the text or under it.
    const labels = ramp(t, 0.16, 0.24) * (1 - ramp(t, 0.33, 0.38));
    const left = isTall ? 0 : width * 0.42;
    const right = width - labels * (isTall ? 84 : 190) - (isTall ? 0 : 24);
    const top = isTall ? Math.min(mix(...TEXT, ramp(t, 0.1, 0.18) * (1 - ramp(t, 0.86, 0.93))), height * 0.55) : 0;
    const distance = Math.max(
      pose.width / (SPREAD * ((right - left) / height)),
      pose.height / (SPREAD * ((height - top) / height)),
    );
    camera.position.set(0, 0, distance);
    camera.aspect = width / height;
    camera.setViewOffset(
      width,
      height,
      width / 2 - (left + right) / 2,
      height / 2 - (top + height) / 2,
      width,
      height,
    );

    page.position.set(0.1 * away, 0.95 * away, -2.2 * away);
    page.rotation.set(pose.tilt + pointer.y * 0.05, pose.turn + pointer.x * 0.09 + spin, 0);
    page.updateMatrixWorld();

    // Closed, it is one flat picture, without any seams.
    const isCut = isWhole && open > 0.0005;
    if (isWhole && whole) front.material.map = isCut ? empty : whole;

    // The page goes dark while one of its pieces is in front.
    const dim = mix(1, 0.32, away);
    front.material.color.setScalar(dim);
    back.material.color.setScalar(dim);
    shadow.visible = isCut;

    parts.forEach(({ name, root, tile, face, card, home, size, lift }) => {
      root.visible = isCut;
      if (!isCut) return;
      root.position.copy(home);
      root.position.z += lift * open;
      root.position.applyMatrix4(page.matrixWorld);
      root.quaternion.copy(page.quaternion);
      let front = 0;
      let turn = 0;
      if (card) {
        const [from, to] = TURNS[name];
        const leave = ramp(t, to - 0.022, to + 0.018);
        front = ramp(t, from - 0.018, from + 0.03) * (1 - leave);
        turn = ramp(t, from + 0.036, from + 0.068) + leave;
        // It comes to the camera, larger, and turns around on the way.
        root.position.lerp(spot.set(0, -0.28, 0.25), front);
        euler.set(0.05 + pointer.y * 0.06, 0.2 + pointer.x * 0.12, 0);
        root.quaternion.slerp(focusAngle.setFromEuler(euler), front);
        euler.set(0, turn * Math.PI, 0);
        root.quaternion.multiply(focusAngle.setFromEuler(euler));
      }
      const isBack = turn > 0.5 && turn < 1.5;
      const grown = Math.min(1.7 / size[0], cardHeight / size[1], 5);
      tile.visible = !isBack;
      // The small pieces with a label are a bit larger, to be seen.
      tile.scale.setScalar(mix(name && name !== "sizes" ? 1 + 0.35 * open : 1, grown, front));
      face.material.color.setScalar(mix(dim, 1, front));
      if (card) {
        card.visible = isBack;
        // At the moment only the edge is seen, both sides are equally high.
        const start = (size[1] * grown) / cardHeight;
        card.scale.setScalar(Math.max(0.02, mix(start, 1, clamp01(1 - Math.abs(turn - 1) * 2)) * mix(0.3, 1, front)));
      }
    });
    camera.updateMatrixWorld();
    renderer.render(scene, camera);

    const spots = {};
    for (const { name, root, size } of parts) {
      if (!name) continue;
      spot.set(size[0] * 0.42, 0, 0.02).applyQuaternion(root.quaternion).add(root.position).project(camera);
      spots[name] = [((spot.x + 1) / 2) * width, ((1 - spot.y) / 2) * height];
    }
    onPlace?.(spots);
  };

  const ask = () => {
    if (isWaiting || isGone) return;
    isWaiting = true;
    requestAnimationFrame(draw);
  };

  const loader = new THREE.TextureLoader();
  const load = async (source) => {
    const texture = await loader.loadAsync(source);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  };
  const put = (mesh, texture) => {
    if (mesh.material.map === texture) return;
    mesh.material.map = texture;
    mesh.material.needsUpdate = true;
  };

  let whole;
  let empty;
  const pictures = [];
  Promise.all([load("/page.webp"), load("/page-empty.webp")])
    .then(async (first) => {
      if (isGone) return;
      [whole, empty] = first;
      parts.forEach(({ face }) => put(face, whole));
      put(front, whole);
      draw();
      onReady?.();
      pictures.push(...(await Promise.all(screens.map(load))));
      if (!isGone && shown !== -1) show(shown);
    })
    .catch(() => {});

  // The page turns around, with the next picture on its other side.
  const show = (index) => {
    shown = index;
    if (!pictures.length) return;
    cancelAnimationFrame(turning);
    if (isWhole) {
      isWhole = false;
      put(front, whole);
    }
    const isFront = Math.cos(spin) > 0;
    put(isFront ? back : front, index === -1 ? whole : pictures[index]);
    const from = spin;
    const to = (Math.round(spin / Math.PI) + 1) * Math.PI;
    const start = performance.now();
    const step = () => {
      if (isGone) return;
      const amount = clamp01((performance.now() - start) / 750);
      spin = mix(from, to, 1 - (1 - amount) ** 3);
      if (amount < 1) turning = requestAnimationFrame(step);
      else if (index === -1) {
        // Back to the page that can come apart.
        spin = 0;
        isWhole = true;
        put(front, whole);
      }
      ask();
    };
    step();
  };

  return {
    move(value) {
      t = value;
      ask();
    },
    show(index) {
      if (index !== shown) show(index);
    },
    point(x, y) {
      pointer.x = x;
      pointer.y = y;
      ask();
    },
    resize(w, h) {
      width = w;
      height = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      if (!isGone) draw();
    },
    dispose() {
      isGone = true;
      cancelAnimationFrame(turning);
      for (const texture of [whole, empty, ...pictures]) texture?.dispose();
      scene.traverse(({ geometry, material }) => {
        geometry?.dispose();
        material?.map?.dispose();
        material?.dispose();
      });
      scene.environment.dispose();
      renderer.dispose();
    },
  };
};
