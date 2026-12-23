import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// The laptop, built from simple shapes. One unit is about 10 cm.
// Every part remembers where it belongs and how far it flies out.
const W = 3.2;
const D = 2.2;
const ACCENT = "#eb1a51";

const metal = (color, roughness = 0.36) =>
  new THREE.MeshStandardMaterial({ color, metalness: 1, roughness });
const plastic = (color, roughness = 0.5) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.1, roughness });

const roundedRect = (Shape, width, height, radius, x = 0, y = 0) => {
  const [l, b, r, t] = [x - width / 2, y - height / 2, x + width / 2, y + height / 2];
  const shape = new Shape();
  shape.moveTo(l + radius, b);
  shape.lineTo(r - radius, b);
  shape.absarc(r - radius, b + radius, radius, -Math.PI / 2, 0);
  shape.lineTo(r, t - radius);
  shape.absarc(r - radius, t - radius, radius, 0, Math.PI / 2);
  shape.lineTo(l + radius, t);
  shape.absarc(l + radius, t - radius, radius, Math.PI / 2, Math.PI);
  shape.lineTo(l, b + radius);
  shape.absarc(l + radius, b + radius, radius, Math.PI, Math.PI * 1.5);
  return shape;
};

/** A flat plate lying on the ground, with optional holes [width, depth, radius, x, z]. */
const plate = (width, depth, height, radius, holes = [], bevel = 0.012) => {
  const shape = roundedRect(THREE.Shape, width - bevel * 2, depth - bevel * 2, radius);
  for (const [w, d, r, x, z] of holes)
    shape.holes.push(roundedRect(THREE.Path, w, d, r, x, -z));
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, height - bevel * 2),
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return geometry;
};

const box = (w, h, d, r = 0.015) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, h / 2.01));

const paint = (width, height, draw) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

/** The same "random" numbers on every visit. */
const dice = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

// Rows of the keyboard: [label, width in keys].
const ROWS = [
  ["esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", ["", 1]],
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", ["delete", 1.5]],
  [["tab", 1.5], "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
  [["caps", 1.75], "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", ["return", 1.75]],
  [["shift", 2.25], "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", ["shift", 2.25]],
  ["fn", "ctrl", "alt", ["cmd", 1.25], ["", 5], ["cmd", 1.25], "alt", "◀", "▲", "▶"],
];
const KEYBOARD = { width: 2.72, depth: 1.02, z: -0.42 };

const makeKeys = () => {
  const keys = [];
  const rowDepth = KEYBOARD.depth / 6;
  ROWS.forEach((row, r) => {
    const entries = row.map((key) => (Array.isArray(key) ? key : [key, 1]));
    const total = entries.reduce((sum, [, size]) => sum + size, 0);
    const unit = KEYBOARD.width / total;
    let x = -KEYBOARD.width / 2;
    for (const [label, size] of entries) {
      keys.push({
        label,
        width: unit * size - 0.026,
        depth: rowDepth - 0.026,
        x: x + (unit * size) / 2,
        z: KEYBOARD.z - KEYBOARD.depth / 2 + rowDepth * (r + 0.5),
      });
      x += unit * size;
    }
  });
  keys[13].isSensor = true;
  return keys;
};

const makeKeyboard = () => {
  const keys = makeKeys();
  const group = new THREE.Group();
  const caps = new THREE.InstancedMesh(box(1, 0.045, 1, 0.012), new THREE.MeshStandardMaterial({ color: "#0d0d10", roughness: 0.7, envMapIntensity: 0.55 }), keys.length);
  caps.castShadow = caps.receiveShadow = true;
  group.add(caps);

  // All letters are one picture; every key shows its own piece of it.
  const [tw, th] = [2048, 768];
  const legends = paint(tw, th, (ctx) => {
    ctx.fillStyle = "#e9e9ee";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const { label, x, z } of keys) {
      ctx.font = `500 ${label.length > 1 ? 30 : 52}px Archivo, Arial, sans-serif`;
      ctx.fillText(
        label,
        ((x + KEYBOARD.width / 2) / KEYBOARD.width) * tw,
        ((z - KEYBOARD.z + KEYBOARD.depth / 2) / KEYBOARD.depth) * th,
      );
    }
  });
  const position = [];
  const uv = [];
  const index = [];
  keys.forEach(({ x, z, width, depth }, i) => {
    for (const [sx, sz] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
      const [px, pz] = [x + (sx * width) / 2, z + (sz * depth) / 2];
      position.push(px, 0, pz);
      uv.push(
        px / KEYBOARD.width + 0.5,
        1 - ((pz - KEYBOARD.z) / KEYBOARD.depth + 0.5),
      );
    }
    const a = i * 4;
    index.push(a, a + 1, a + 2, a, a + 2, a + 3);
  });
  const letters = new THREE.BufferGeometry();
  letters.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  letters.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  letters.setIndex(index);
  const letterMesh = new THREE.Mesh(
    letters,
    new THREE.MeshBasicMaterial({ map: legends, transparent: true, depthWrite: false }),
  );
  letterMesh.frustumCulled = false;
  group.add(letterMesh);

  // The fingerprint sensor: a red ring on the last key of the top row.
  const sensor = keys.find(({ isSensor }) => isSensor);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.042, 0.054, 40).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: ACCENT, toneMapped: false }),
  );
  group.add(ring);

  const matrix = new THREE.Matrix4();
  const place = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const size = new THREE.Vector3();
  const roll = dice(7);
  const loose = keys.map(() => [roll() - 0.5, roll(), roll() - 0.5]);

  /** 0 is a normal keyboard. The keys rise as a wave from left to right. */
  const lift = (open) => {
    keys.forEach(({ x, z, width, depth }, i) => {
      const [a, b, c] = loose[i];
      const wave = Math.max(0, Math.sin(open * Math.PI + (x / W) * 1.1));
      const flight = Math.sin(open * Math.PI);
      const y = 0.03 + open * (0.05 + b * 0.09) + flight * wave * (0.25 + b * 0.55);
      place.set(x * (1 + open * 0.05), y, z + (z - KEYBOARD.z) * open * 0.07);
      const tumble = (flight * 0.3) / Math.max(0.2, width);
      euler.set(a * tumble, 0, c * tumble);
      turn.setFromEuler(euler);
      size.set(width, 1, depth);
      caps.setMatrixAt(i, matrix.compose(place, turn, size));
      const corners = letters.attributes.position;
      for (const [k, [sx, sz]] of [[-1, 1], [1, 1], [1, -1], [-1, -1]].entries()) {
        size.set((sx * width) / 2, 0.0235, (sz * depth) / 2).applyQuaternion(turn).add(place);
        corners.setXYZ(i * 4 + k, size.x, size.y, size.z);
      }
      if (keys[i] === sensor) ring.position.set(place.x, place.y + 0.026, place.z);
    });
    caps.instanceMatrix.needsUpdate = true;
    letters.attributes.position.needsUpdate = true;
  };
  lift(0);
  return { group, lift, ring };
};

const makeBoard = () => {
  const group = new THREE.Group();
  const [w, d] = [2.0, 0.92];
  const roll = dice(42);
  const traces = paint(1400, 644, (ctx, cw, ch) => {
    ctx.fillStyle = "#15171d";
    ctx.fillRect(0, 0, cw, ch);
    ctx.lineWidth = 2;
    for (let i = 0; i < 210; i++) {
      ctx.strokeStyle = roll() < 0.25 ? "#6b4a2c" : "#2a2e39";
      let [x, y] = [roll() * cw, roll() * ch];
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < 3; s++) {
        const [dx, dy] = [[1, 0], [0, 1], [1, 1], [1, -1]][Math.floor(roll() * 4)];
        const length = 20 + roll() * 110;
        ctx.lineTo((x += dx * length), (y += dy * length));
      }
      ctx.stroke();
      ctx.fillStyle = "#a8743f";
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, 7);
      ctx.fill();
    }
  });
  const pcb = new THREE.Mesh(box(w, 0.03, d, 0.01), [
    ...Array(6),
  ].map((_, side) =>
    side === 2
      ? new THREE.MeshStandardMaterial({ map: traces, roughness: 0.45, metalness: 0.35 })
      : plastic("#1a1c22"),
  ));
  group.add(pcb);

  const chip = (cw, cd, ch, x, z, material, text) => {
    const mesh = new THREE.Mesh(box(cw, ch, cd, 0.008), material);
    mesh.position.set(x, 0.015 + ch / 2, z);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    if (text) {
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(cw * 0.9, cd * 0.9).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({
          transparent: true,
          depthWrite: false,
          map: paint(512, Math.round((512 * cd) / cw), (ctx, tw, th) => {
            ctx.fillStyle = text.ink ?? "#e4e4ea";
            ctx.textBaseline = "top";
            ctx.font = `600 ${text.size}px Archivo, Arial, sans-serif`;
            ctx.fillText(text.title, 24, 22);
            ctx.font = "500 38px Archivo, Arial, sans-serif";
            ctx.fillStyle = text.ink ?? "#a9aab4";
            text.lines.forEach((line, i) => ctx.fillText(line, 26, 40 + text.size + i * 44));
            ctx.fillStyle = ACCENT;
            ctx.beginPath();
            ctx.arc(tw - 44, th - 44, 14, 0, 7);
            ctx.fill();
          }),
        }),
      );
      label.position.set(x, 0.0165 + ch, z);
      group.add(label);
    }
    return mesh;
  };
  const black = plastic("#0c0c0f", 0.38);
  const server = chip(0.5, 0.42, 0.05, -0.22, 0.02, metal("#8b8d97", 0.3), {
    ink: "#0c0c0f",
    title: "Server",
    size: 92,
    lines: ["Next.js", "Node.js", "Express"],
  });
  const data = [0, 1].map((i) =>
    chip(0.36, 0.26, 0.036, 0.52, -0.2 + i * 0.36, black, {
      title: i ? "Firebase" : "MongoDB",
      size: 72,
      lines: [i ? "Supabase" : "Database"],
    }),
  );
  for (const [x, z] of [[-0.72, -0.24], [-0.72, 0.02], [-0.72, 0.28]]) chip(0.26, 0.18, 0.03, x, z, black);
  chip(0.16, 0.16, 0.03, 0.18, -0.3, black);
  chip(0.2, 0.12, 0.03, 0.2, 0.32, black);

  // Small parts between the chips.
  const spots = [];
  while (spots.length < 170) {
    const [x, z] = [(roll() - 0.5) * (w - 0.08), (roll() - 0.5) * (d - 0.08)];
    const isTaken = group.children.some(
      ({ position: p, geometry }) =>
        geometry.parameters?.width < 1 &&
        Math.abs(p.x - x) < geometry.parameters.width / 2 + 0.03 &&
        Math.abs(p.z - z) < (geometry.parameters.depth ?? 0) / 2 + 0.03,
    );
    if (!isTaken) spots.push([x, z, roll()]);
  }
  const small = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.034, 0.02, 0.018),
    new THREE.MeshStandardMaterial({ metalness: 0.5, roughness: 0.4 }),
    spots.length,
  );
  const matrix = new THREE.Matrix4();
  spots.forEach(([x, z, kind], i) => {
    matrix.makeRotationY(kind > 0.5 ? Math.PI / 2 : 0).setPosition(x, 0.025, z);
    small.setMatrixAt(i, matrix);
    small.setColorAt(i, new THREE.Color(kind < 0.3 ? "#b98a55" : kind < 0.75 ? "#8b8d96" : "#26272d"));
  });
  group.add(small);
  return { group, server, data: data[0] };
};

const makeFan = () => {
  const group = new THREE.Group();
  const housing = new THREE.Mesh(
    plate(0.62, 0.62, 0.075, 0.2, [[0.47, 0.47, 0.234, 0, 0]], 0.006),
    metal("#24252b", 0.5),
  );
  housing.castShadow = true;
  const blades = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 0.045, 0.007), metal("#3f4149", 0.45), 31);
  const matrix = new THREE.Matrix4();
  const offset = new THREE.Matrix4().makeTranslation(0.145, 0.035, 0);
  for (let i = 0; i < 31; i++)
    blades.setMatrixAt(i, matrix.makeRotationY((i / 31) * Math.PI * 2).multiply(offset));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 32), metal("#6a6c75", 0.3));
  hub.position.y = 0.035;
  const rotor = new THREE.Group();
  rotor.add(blades, hub);
  group.add(housing, rotor);
  return { group, rotor };
};

const makeLid = () => {
  const [w, d] = [W, D - 0.06];
  const pivot = new THREE.Group();
  // Built closed: it lies over the keys, with the screen looking down.
  const back = new THREE.Mesh(plate(w, d, 0.05, 0.11), metal("#83858f", 0.32));
  back.position.set(0, 0.035, d / 2);
  back.castShadow = true;

  const panel = new THREE.Group();
  const [sw, sd] = [w - 0.14, (w - 0.14) * 0.625];
  const slab = new THREE.Mesh(box(sw, 0.02, sd, 0.008), metal("#4c4e57", 0.4));
  slab.position.y = 0.012;
  const screenShape = new THREE.PlaneGeometry(sw, sd).rotateX(Math.PI / 2);
  const screens = [0, 1].map((i) => {
    const mesh = new THREE.Mesh(
      screenShape,
      new THREE.MeshBasicMaterial({ color: "#000", toneMapped: false, transparent: true }),
    );
    mesh.position.y = -0.002 - i * 0.002;
    mesh.renderOrder = 1 + i;
    panel.add(mesh);
    return mesh;
  });
  panel.add(slab);
  panel.position.set(0, 0.025, d / 2);

  const glass = new THREE.Group();
  const bezel = new THREE.Mesh(
    plate(w + 0.006, d + 0.006, 0.03, 0.113, [[sw - 0.02, sd - 0.02, 0.04, 0, 0]], 0.003),
    plastic("#060608", 0.2),
  );
  const pane = new THREE.Mesh(
    new THREE.PlaneGeometry(sw, sd).rotateX(Math.PI / 2),
    new THREE.MeshStandardMaterial({
      color: "#fff",
      metalness: 1,
      roughness: 0.04,
      transparent: true,
      opacity: 0.07,
      depthWrite: false,
    }),
  );
  pane.renderOrder = 4;
  glass.add(bezel, pane);
  glass.position.set(0, 0.008, d / 2);

  pivot.add(back, panel, glass);
  return { pivot, back, panel, glass, screens };
};

export const createLaptop = () => {
  const root = new THREE.Group();
  const add = (object, home, away, twist = [0, 0, 0]) => {
    object.position.set(...home);
    object.traverse?.((child) => {
      if (child.isMesh && !child.material.transparent) child.receiveShadow = true;
    });
    root.add(object);
    return { object, home, away, twist };
  };

  const alu = metal("#83858f", 0.34);
  const dark = plastic("#0a0a0c", 0.6);

  // Bottom shell: a floor with a rim around it.
  const shell = new THREE.Group();
  const floor = new THREE.Mesh(plate(W, D, 0.03, 0.12), metal("#2b2c32", 0.5));
  const rim = new THREE.Mesh(plate(W, D, 0.09, 0.12, [[W - 0.07, D - 0.07, 0.09, 0, 0]], 0.008), alu);
  rim.position.y = 0.02;
  floor.castShadow = rim.castShadow = true;
  shell.add(floor, rim);

  // Battery: four cells and a red pull tab.
  const battery = new THREE.Group();
  for (const [i, x] of [-0.99, -0.33, 0.33, 0.99].entries()) {
    const cell = new THREE.Mesh(box(0.62, 0.06, 0.78, 0.03), plastic("#131316", 0.42));
    cell.position.x = x;
    cell.castShadow = true;
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(0.44, 0.012).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: i === 3 ? ACCENT : "#4a4b53" }),
    );
    strip.position.set(x, 0.031, 0.28);
    battery.add(cell, strip);
  }

  const board = makeBoard();
  const fans = [makeFan(), makeFan()];
  const pipe = new THREE.Group();
  for (const offset of [0, 0.05]) {
    const curve = new THREE.CatmullRomCurve3(
      [[-1.2, 0.04], [-0.75, 0.0], [-0.22, 0.16], [0.3, 0.0], [0.75, 0], [1.2, 0.04]].map(
        ([x, z]) => new THREE.Vector3(x, 0, z + offset),
      ),
    );
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.019, 10), metal("#c07a4b", 0.25));
    tube.castShadow = true;
    pipe.add(tube);
  }

  // Top: a deck with an opening for the keyboard and one for the trackpad.
  const deck = new THREE.Group();
  const top = new THREE.Mesh(
    plate(W, D, 0.035, 0.12, [
      [KEYBOARD.width + 0.05, KEYBOARD.depth + 0.05, 0.05, 0, KEYBOARD.z],
      [1.24, 0.74, 0.06, 0, 0.6],
    ], 0.008),
    alu,
  );
  top.castShadow = true;
  const tray = new THREE.Mesh(box(KEYBOARD.width + 0.08, 0.008, KEYBOARD.depth + 0.08, 0.004), dark);
  tray.position.set(0, 0.004, KEYBOARD.z);
  deck.add(top, tray);

  const keyboard = makeKeyboard();
  const trackpad = new THREE.Mesh(plate(1.22, 0.72, 0.022, 0.055, [], 0.004), metal("#8d8f99", 0.22));
  trackpad.castShadow = true;

  const screwShape = new THREE.CylinderGeometry(0.03, 0.03, 0.02, 20);
  const pinShape = new THREE.CylinderGeometry(0.013, 0.013, 0.08, 12).translate(0, -0.05, 0);
  const steel = metal("#a9abb5", 0.25);
  const screws = [[-1.48, -0.98], [0, -1.0], [1.48, -0.98], [-1.48, 0.98], [1.48, 0.98], [0, 0.98]].map(
    ([x, z], i) => {
      const screw = new THREE.Group();
      screw.add(new THREE.Mesh(screwShape, steel), new THREE.Mesh(pinShape, steel));
      return add(screw, [x, 0.105, z], [x * 0.16, 0.62 + (i % 3) * 0.16, z * 0.22], [2.4 + i, i, 1.2]);
    },
  );

  const parts = [
    add(shell, [0, 0, 0], [0, -0.95, 0]),
    add(battery, [0, 0.065, 0.62], [0, -0.42, 0.24], [0.04, 0, 0]),
    add(board.group, [0, 0.05, -0.42], [0, -0.12, -0.06]),
    add(fans[0].group, [-1.22, 0.035, -0.55], [-0.62, -0.1, -0.12], [0, 0.5, 0.12]),
    add(fans[1].group, [1.22, 0.035, -0.55], [0.62, -0.1, -0.12], [0, -0.5, -0.12]),
    add(pipe, [0, 0.105, -0.86], [0, 0.3, -0.42], [0.1, 0, 0]),
    add(deck, [0, 0.105, 0], [0, 0.55, 0.1]),
    add(keyboard.group, [0, 0.105, 0], [0, 0.88, 0.1]),
    add(trackpad, [0, 0.112, 0.6], [0, 0.78, 0.42], [0.12, 0, 0]),
    ...screws,
  ];

  const over = parts.filter(({ object }) =>
    [pipe, deck, keyboard.group, trackpad].includes(object),
  );
  over.push(...screws);

  const lid = makeLid();
  lid.pivot.position.set(0, 0.145, -D / 2 + 0.05);
  root.add(lid.pivot);

  const point = (object, x = 0, y = 0, z = 0) => () =>
    object.localToWorld(new THREE.Vector3(x, y, z));

  return {
    root,
    screens: lid.screens,
    ring: keyboard.ring,
    // Where the labels point.
    anchors: {
      interface: point(lid.panel, W * 0.36, -0.01, 0.35),
      accounts: point(keyboard.ring),
      server: point(board.server, 0.14, 0.03, 0.12),
      database: point(board.data, 0.12, 0.02, 0),
    },
    /**
     * `open` takes the laptop apart, `lifted` moves the top half out of the
     * way of the board, `angle` opens the lid and `spin` turns the fans.
     */
    pose({ open, angle, spin, lifted }) {
      const flight = Math.sin(open * Math.PI);
      for (const { object, home, away, twist } of parts) {
        object.position.set(...home.map((value, i) => value + away[i] * open));
        object.rotation.set(...twist.map((value) => value * (open * 0.35 + flight * 0.65)));
      }
      for (const { object } of over) {
        object.position.y += lifted * 2.6;
        object.position.z -= lifted * 0.8;
      }
      keyboard.lift(open);
      fans.forEach(({ rotor }, i) => (rotor.rotation.y = spin * (i ? -1 : 1)));
      lid.pivot.rotation.x = -angle;
      lid.pivot.position.y = 0.145 + open + lifted * 2;
      lid.pivot.position.z = -D / 2 + 0.05 - open * 0.3;
      lid.back.position.y = 0.035 + open * 0.34;
      lid.panel.position.y = 0.025;
      lid.glass.position.y = 0.008 - open * 0.4;
    },
  };
};
