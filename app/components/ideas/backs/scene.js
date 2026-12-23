import * as THREE from "three";
import { makeBody, makeFace } from "../../page3d/model";
import { makeStudio, ramp } from "../../page3d/scene";
import { CLOSE, inTurn, OPEN, plates } from "./plates";

const THICK = 0.17;
const FOV = 26;
const SPREAD = 2 * Math.tan((FOV * Math.PI) / 360);
const DPI = 440;
const mix = (a, b, amount) => a + (b - a) * amount;

const wrap = (ctx, text, width) => {
  const lines = [""];
  for (const word of text.split(" ")) {
    const longer = `${lines.at(-1)} ${word}`.trim();
    if (ctx.measureText(longer).width > width && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = longer;
  }
  return lines;
};

const toTexture = (canvas) => {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

const makeCanvas = (width, height, colour) => {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * DPI);
  canvas.height = Math.round(height * DPI);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = colour;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textBaseline = "alphabetic";
  return { canvas, ctx };
};

const write = (ctx, lines, x, y, step) => lines.forEach((line, i) => ctx.fillText(line, x, y + i * step));

// The name, as large as it fits.
const paintFront = ({ name, text, look }, width, height, font) => {
  const { canvas, ctx } = makeCanvas(width, height, look.face);
  const pad = 0.27 * DPI;
  const full = canvas.width - pad * 2;
  ctx.font = `600 100px ${font}`;
  ctx.letterSpacing = "-4px";
  const size = Math.min((100 * full) / ctx.measureText("Database").width, canvas.height * 0.34);
  ctx.font = `600 ${size}px ${font}`;
  ctx.letterSpacing = `${-0.045 * size}px`;
  ctx.fillStyle = look.text;
  ctx.fillText(name, pad - size * 0.05, canvas.height - pad);
  const small = canvas.width > canvas.height ? 0.155 * DPI : 0.19 * DPI;
  ctx.font = `500 ${small}px ${font}`;
  ctx.letterSpacing = "0px";
  ctx.fillStyle = look.soft;
  write(ctx, wrap(ctx, text, Math.min(full, small * 24)), pad, pad + small * 0.8, small * 1.32);
  return toTexture(canvas);
};

const paintTools = ({ name, look, rows }, width, height, font) => {
  const { canvas, ctx } = makeCanvas(width, height, look.face);
  const isWide = width > height;
  const pad = 0.27 * DPI;
  const full = canvas.width - pad * 2;
  const title = (isWide ? 0.24 : 0.27) * DPI;
  ctx.font = `600 ${title}px ${font}`;
  ctx.letterSpacing = `${-0.03 * title}px`;
  ctx.fillStyle = look.text;
  ctx.fillText(name, pad, pad + title * 0.8);

  // With few tools there is room for the whole sentence.
  const isShort = rows.length < 4;
  const top = pad + title * 1.3;
  const step = Math.min((canvas.height - pad * 0.7 - top) / rows.length, (isShort ? (isWide ? 1 : 1.4) : isWide ? 0.56 : 0.72) * DPI);
  const size = Math.min(step * (isWide ? 0.42 : 0.36), (isShort ? 0.22 : isWide ? 0.17 : 0.2) * DPI);
  const column = isWide ? full * (isShort ? 0.31 : 0.27) : 0;
  rows.forEach((row, i) => {
    const y = top + step * i;
    ctx.fillStyle = look.line;
    ctx.fillRect(pad, y, full, 3);
    ctx.letterSpacing = "0px";
    ctx.font = `600 ${size}px ${font}`;
    ctx.fillStyle = look.text;
    ctx.fillText(row.name, pad, isWide ? y + step / 2 + size * 0.36 : y + (isShort ? size * 1.6 : step * 0.44));
    // One line if it fits, and never outside the plate.
    const text = isWide || isShort ? row.long : row.short;
    let small = size * (isWide ? 0.88 : 0.8);
    ctx.font = `500 ${small}px ${font}`;
    const room = full - column;
    const taken = ctx.measureText(text).width;
    ctx.fillStyle = look.soft;
    if (taken > room) {
      small *= Math.max(0.78, room / taken);
      ctx.font = `500 ${small}px ${font}`;
    }
    const lines = wrap(ctx, text, room);
    const middle = isWide ? y + step / 2 + small * 0.36 - ((lines.length - 1) * small * 1.2) / 2 : y + (isShort ? size * 2.9 : step * 0.8);
    write(ctx, lines, pad + column, middle, small * 1.2);
  });
  return toTexture(canvas);
};

const paintStory = ({ look, title, story }, width, height, font) => {
  const { canvas, ctx } = makeCanvas(width, height, look.face);
  const pad = 0.24 * DPI;
  const full = canvas.width - pad * 2;
  ctx.font = `600 100px ${font}`;
  const large = Math.min(0.4 * DPI, (96 * full) / ctx.measureText(title).width);
  ctx.font = `600 ${large}px ${font}`;
  ctx.letterSpacing = `${-0.035 * large}px`;
  ctx.fillStyle = look.text;
  ctx.fillText(title, pad, pad + large * 0.8);
  ctx.letterSpacing = "0px";
  const size = 0.158 * DPI;
  let y = pad + large * 1.25 + size;
  story.forEach((text, i) => {
    const isLast = i === story.length - 1;
    ctx.font = `${isLast ? 600 : 500} ${size}px ${font}`;
    ctx.fillStyle = isLast ? look.text : look.soft;
    const lines = wrap(ctx, text, full);
    write(ctx, lines, pad, y, size * 1.38);
    y += lines.length * size * 1.38 + size * 0.75;
  });
  return toTexture(canvas);
};

/** The stack of plates. `move(t)` puts everything where it is at that scroll. */
export const createStack = (canvas, { font, onReady }) => {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.environment = makeStudio(renderer);
  const key = new THREE.DirectionalLight("#ffffff", 1.5);
  key.position.set(-3, 6, 5);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

  let width = 0;
  let height = 0;
  let t = 0;
  let isTall = null;
  let isWaiting = false;
  let isGone = false;
  let photo;
  let parts = [];
  const pointer = { x: 0, y: 0 };

  // The plates lie flat and are seen from above, one corner to the front.
  const lying = new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.02, 0, 0));
  lying.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.62));
  const up = new THREE.Vector3(0, 0, 1).applyQuaternion(lying);
  // Out of the stack like a drawer: flat, to the front and down.
  const out = new THREE.Vector3(0, -Math.cos(1.02), Math.sin(1.02));
  const facing = new THREE.Quaternion();
  const turned = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const spot = new THREE.Vector3();

  const free = ({ geometry, material }) => {
    geometry?.dispose();
    if (material?.map !== photo) material?.map?.dispose();
    material?.dispose();
  };
  const clear = () => {
    parts.forEach(({ root }) => {
      scene.remove(root);
      root.traverse(free);
    });
    parts = [];
  };

  const build = () => {
    clear();
    parts = plates.map((plate) => {
      const size = isTall || plate.photo ? [2.96, 3.7] : [4.7, 2.95];
      const [w, h] = size;
      const root = new THREE.Group();
      const edge = new THREE.MeshStandardMaterial({ color: plate.look.edge, metalness: 0.62, roughness: 0.26 });
      root.add(makeBody(w, h, 0.13, THICK, edge, 0.02));
      const front = makeFace(w - 0.03, h - 0.03, 0.115);
      front.position.z = THICK / 2 + 0.001;
      front.material.map = plate.photo ? photo : paintFront(plate, w, h, font);
      const back = makeFace(w - 0.03, h - 0.03, 0.115);
      back.position.z = -THICK / 2 - 0.001;
      back.rotation.y = Math.PI;
      back.material.map = (plate.photo ? paintStory : paintTools)(plate, w, h, font);
      root.add(front, back);
      scene.add(root);
      return { root, front, back, edge, size };
    });
  };

  const draw = () => {
    isWaiting = false;
    if (isGone || !photo || !width) return;
    const open = ramp(t, ...OPEN) * (1 - ramp(t, ...CLOSE));
    const turns = parts.map((_, i) => {
      const u = inTurn(t, i);
      return { front: ramp(u, 0, 0.24) * (1 - ramp(u, 0.8, 1)), turn: ramp(u, 0.36, 0.58) };
    });
    const away = Math.max(...turns.map(({ front }) => front));
    const inFront = ramp(t, OPEN[1] - 0.02, OPEN[1] + 0.03);

    // The title is above the closed stack. Later the plates have the whole screen.
    const free = isTall ? 60 : 0;
    const top = mix(Math.min(height * 0.32, isTall ? 210 : 190), free, inFront * (1 - ramp(t, ...CLOSE)));
    const distance = Math.max(
      mix(isTall ? 4.9 : 5.5, isTall ? 4.9 : 6.2, open) / (SPREAD * (width / height)),
      mix(isTall ? 4.1 : 3.9, isTall ? 6.4 : 6.3, open) / (SPREAD * ((height - top - 20) / height)),
    );
    camera.position.set(0, 0, distance);
    camera.aspect = width / height;
    camera.setViewOffset(width, height, 0, -top / 2, width, height);
    const seen = distance * SPREAD;

    const gap = mix(THICK + 0.012, 0.98, open);
    parts.forEach(({ root, front, back, edge, size }, i) => {
      const { front: near, turn } = turns[i];
      root.position.copy(up).multiplyScalar(((plates.length - 1) / 2 - i) * gap);
      // The stack makes room behind the plate in front.
      root.position.z -= away * 4.4 * (1 - near);
      root.quaternion.copy(lying);
      turned.setFromAxisAngle(spot.set(0, 1, 0), t * 0.35 - 0.1 + pointer.x * 0.05);
      root.quaternion.premultiply(turned);
      root.position.applyQuaternion(turned);

      const side = isTall ? 0.9 : Math.max(0.6, 1 - 400 / width);
      const fit = Math.min(
        (seen * (width / height) * side) / size[0],
        (seen * ((height - top) / height) * (isTall ? 0.76 : i === parts.length - 1 ? 0.88 : 0.82)) / size[1],
      );
      euler.set(0.03 + pointer.y * 0.05, -0.1 + pointer.x * 0.09, 0);
      facing.setFromEuler(euler);
      // It is out of the stack before it stands up, so it never cuts through the others.
      const stand = ramp(near, 0.3, 1);
      root.position.lerp(spot.set(0, 0, 0.6), stand).addScaledVector(out, 4 * near * (1 - near) * 2.6);
      root.quaternion.slerp(facing, stand);
      turned.setFromAxisAngle(spot.set(0, 1, 0), turn * Math.PI * (near > 0 ? 1 : 0));
      root.quaternion.multiply(turned);
      // A read plate goes home with its front up again.
      const u = inTurn(t, i);
      if (u > 0.8 && near > 0) {
        turned.setFromAxisAngle(spot.set(0, 1, 0), (1 - stand) * Math.PI);
        root.quaternion.multiply(turned);
      }
      // At 0.6 it is a little closer to the camera than the size is for.
      root.scale.setScalar(mix(1, fit * ((distance - 0.6) / distance), stand));
      const light = mix(mix(1, 0.2, away), 1, near);
      front.material.color.setScalar(light);
      back.material.color.setScalar(light);
      edge.envMapIntensity = mix(1, 0.35, away * (1 - near));
      root.renderOrder = near;
    });
    renderer.render(scene, camera);
  };

  const ask = () => {
    if (isWaiting || isGone) return;
    isWaiting = true;
    requestAnimationFrame(draw);
  };

  new THREE.TextureLoader()
    .loadAsync(plates.at(-1).photo)
    .then((texture) => {
      if (isGone) return texture.dispose();
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      photo = texture;
      if (isTall !== null) build();
      draw();
      onReady?.();
    })
    .catch(() => {});

  return {
    move(value) {
      t = value;
      ask();
    },
    point(x, y) {
      pointer.x = x;
      pointer.y = y;
      ask();
    },
    resize(w, h) {
      [width, height] = [w, h];
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      const tall = w / h < 0.95;
      if (tall !== isTall) {
        isTall = tall;
        if (photo) build();
      }
      draw();
    },
    dispose() {
      isGone = true;
      clear();
      photo?.dispose();
      scene.environment.dispose();
      renderer.dispose();
    },
  };
};
