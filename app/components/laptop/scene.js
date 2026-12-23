import * as THREE from "three";
import { createLaptop } from "./model";

const mix = (a, b, amount) => a + (b - a) * amount;
const clamp01 = (value) => Math.max(0, Math.min(1, value));

/** 0 before `from`, 1 after `to`, and eased in between. */
export const ramp = (value, from, to) => {
  const x = clamp01((value - from) / (to - from));
  return x * x * (3 - 2 * x);
};

// The camera at each moment of the scroll. `at` is the scroll position, `side`
// moves the laptop away from the text, as a part of the screen.
const SHOTS = [
  { at: 0.0, eye: [-3.05, 1.8, 7.8], look: [0, 0.78, -0.3], side: 1, angle: 1.86 },
  { at: 0.07, eye: [-3.05, 1.8, 7.8], look: [0, 0.78, -0.3], side: 1, angle: 1.86 },
  { at: 0.24, eye: [-4.8, 5.1, 10.0], look: [0, 0.95, -0.4], side: 0.7, angle: 1.95 },
  { at: 0.33, eye: [-4.0, 5.2, 10.3], look: [0, 0.95, -0.4], side: 0.7, angle: 1.95 },
  { at: 0.41, eye: [-1.5, 2.7, 5.2], look: [0, 2.0, -1.3], side: 1, angle: 1.95 },
  { at: 0.47, eye: [-1.1, 2.7, 5.2], look: [0, 2.0, -1.3], side: 1, angle: 1.95 },
  { at: 0.54, eye: [0.35, 3.3, 2.1], look: [0.92, 1.0, -0.62], side: 1.25, angle: 2.25 },
  { at: 0.6, eye: [0.6, 3.2, 2.1], look: [0.92, 1.0, -0.62], side: 1.25, angle: 2.25 },
  { at: 0.67, eye: [-1.0, 2.9, 1.9], look: [-0.12, -0.1, -0.42], side: 1.15, angle: 2.25 },
  { at: 0.72, eye: [-0.8, 2.9, 1.9], look: [-0.12, -0.1, -0.42], side: 1.15, angle: 2.25 },
  { at: 0.78, eye: [0.2, 2.1, 1.3], look: [0.52, -0.1, -0.44], side: 1.2, angle: 2.25 },
  { at: 0.83, eye: [0.4, 2.1, 1.3], look: [0.52, -0.1, -0.44], side: 1.2, angle: 2.25 },
  { at: 0.93, eye: [-2.0, 1.5, 7.9], look: [0, 0.8, -0.5], side: 1, angle: 1.8 },
  { at: 1.0, eye: [-1.4, 1.4, 7.7], look: [0, 0.8, -0.5], side: 1, angle: 1.8 },
];

// On a tall screen the text is above the laptop and needs this much, in px.
const TEXT = 335;

const isOpen = (t) => ramp(t, 0.08, 0.24) * (1 - ramp(t, 0.84, 0.93));
// The top is lifted away while the camera looks at the board under it.
const isLifted = (t) => ramp(t, 0.6, 0.67) * (1 - ramp(t, 0.83, 0.88));

const shotAt = (t) => {
  const next = SHOTS.findIndex(({ at }) => at > t);
  if (next < 1) return SHOTS[next === 0 ? 0 : SHOTS.length - 1];
  const [a, b] = [SHOTS[next - 1], SHOTS[next]];
  const amount = ramp(t, a.at, b.at);
  const blend = (from, to) => from.map((value, i) => mix(value, to[i], amount));
  return {
    eye: blend(a.eye, b.eye),
    look: blend(a.look, b.look),
    side: mix(a.side, b.side, amount),
    angle: mix(a.angle, b.angle, amount),
  };
};

// A dark studio with soft lights, for the reflections in the metal.
const makeStudio = (renderer) => {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color("#07070a");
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
  light("#ffffff", 9, [9, 3.5], [-1, 7, -1]);
  light("#e6ebff", 12, [1.6, 8], [-8, 2.5, 1]);
  light("#ff2a5f", 13, [1.2, 7], [8, 0.8, -3.5]);
  light("#cfd3e2", 1.5, [16, 5], [-3, 4, -9]);
  light("#ffffff", 2.2, [9, 3], [1, 2.5, 9]);
  const generator = new THREE.PMREMGenerator(renderer);
  const { texture } = generator.fromScene(studio, 0.02);
  generator.dispose();
  return texture;
};

export const createScene = (canvas, { screens, onReady, onPlace }) => {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.environment = makeStudio(renderer);
  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(-2.5, 6, 2.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 12 });
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  scene.add(key);

  const laptop = createLaptop();
  scene.add(laptop.root);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);

  let width = 1;
  let height = 1;
  let t = 0;
  let isWaiting = false;
  let isGone = false;
  const pointer = { x: 0, y: 0 };

  const draw = () => {
    isWaiting = false;
    if (isGone) return;
    const isTall = width < height * 1.05;
    const shot = shotAt(t);
    const open = isOpen(t);
    laptop.pose({ open, angle: shot.angle, spin: t * 60, lifted: isLifted(t) });

    // On a tall screen the camera steps back until the laptop fits.
    const look = new THREE.Vector3(...shot.look);
    const eye = new THREE.Vector3(...shot.eye).sub(look);
    const room = height - TEXT;
    eye.multiplyScalar(
      isTall
        ? mix(1, 1.05 / (width / height), 0.86) * Math.max(1, (width * 0.72) / room)
        : Math.max(1, 1.6 / (width / height)),
    );
    eye.applyAxisAngle(new THREE.Vector3(0, 1, 0), pointer.x * -0.07);
    eye.y += pointer.y * 0.25;
    camera.position.copy(look).add(eye);
    camera.lookAt(look);
    camera.aspect = width / height;
    camera.setViewOffset(
      width,
      height,
      isTall ? 0 : -width * 0.19 * shot.side,
      isTall ? -Math.max(TEXT / 2, height * 0.17) * shot.side : -height * 0.03,
      width,
      height,
    );
    renderer.render(scene, camera);

    const spots = {};
    for (const [name, find] of Object.entries(laptop.anchors)) {
      const spot = find().project(camera);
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
  const pictures = screens.map((source, i) =>
    loader.load(source, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      if (i === 0) {
        show(shown);
        draw();
        onReady?.();
      } else ask();
    }),
  );

  // Two sheets on the screen: the new picture fades in over the old one.
  let shown = 0;
  let fading = 0;
  const show = (index) => {
    const [under, over] = laptop.screens;
    under.material.map = pictures[shown];
    under.material.color.set("#fff");
    under.material.needsUpdate = true;
    over.material.map = pictures[index];
    over.material.color.set("#fff");
    over.material.needsUpdate = true;
    shown = index;
    const start = performance.now();
    cancelAnimationFrame(fading);
    const fade = () => {
      if (isGone) return;
      over.material.opacity = clamp01((performance.now() - start) / 420);
      ask();
      if (over.material.opacity < 1) fading = requestAnimationFrame(fade);
    };
    fade();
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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 700 ? 1.75 : 2));
      renderer.setSize(w, h, false);
      if (!isGone) draw();
    },
    dispose() {
      isGone = true;
      cancelAnimationFrame(fading);
      scene.traverse(({ geometry, material }) => {
        geometry?.dispose();
        for (const each of [material].flat()) {
          each?.map?.dispose();
          each?.dispose();
        }
      });
      scene.environment.dispose();
      renderer.dispose();
    },
  };
};
