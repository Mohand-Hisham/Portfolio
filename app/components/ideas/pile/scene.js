import * as THREE from "three";
import Matter from "matter-js";
import { makeBody, makeFace } from "../../page3d/model";
import { makeStudio, ramp } from "../../page3d/scene";

const { Body, Bodies, Composite, Constraint, Engine, Query, Sleeping, Vector } = Matter;

// The weight is worked out flat, in px. The scene shows it in 3D, where 100 px
// is 1, so every tile is exactly where the pointer finds it.
const UNIT = 100;
const DISTANCE = 13;
const STEP = 1000 / 60;
const FASTEST = 38;

const LOOKS = {
  interface: { face: "#f3f2f0", text: "#131316", edge: "#b9bac2" },
  server: { face: "#30303a", text: "#f3f2f0", edge: "#3c3c47" },
  data: { face: "#9a9aa5", text: "#0b0b0e", edge: "#83848e" },
  tools: { face: "#191920", text: "#c9c8d0", edge: "#2c2c35" },
};

const paintName = (name, width, height, look, font) => {
  const canvas = document.createElement("canvas");
  const sharp = 3;
  canvas.width = Math.round(width * sharp);
  canvas.height = Math.round(height * sharp);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = look.face;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = look.text;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `600 ${height * 0.44 * sharp}px ${font}`;
  ctx.letterSpacing = `${-0.012 * height * sharp}px`;
  ctx.fillText(name, canvas.width / 2, canvas.height * 0.65);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

/**
 * The pile. `spot` gives the place, in px, where the picked tile is shown.
 * With `isCalm` nothing falls or flies: every change is there at once.
 */
export const createPile = (canvas, { tools, font, isCalm, spot, onPick }) => {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  scene.environment = makeStudio(renderer);
  const key = new THREE.DirectionalLight("#ffffff", 1.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 6;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.16 }));
  wall.position.z = -0.35;
  wall.receiveShadow = true;
  scene.add(wall);
  const camera = new THREE.PerspectiveCamera();

  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.scale = 0.0016;
  const measure = document.createElement("canvas").getContext("2d");

  let width = 0;
  let height = 0;
  let tiles = [];
  let ball;
  let walls = [];
  let isOpen = false;
  let isSeen = false;
  let isGone = false;
  let frame = 0;
  let last = 0;
  let rest = 0;
  let picked = null;
  let group = null;
  let held = null;
  let hovered = null;

  const free = ({ geometry, material }) => {
    geometry?.dispose();
    material?.map?.dispose();
    material?.dispose();
  };

  const clear = () => {
    Composite.clear(engine.world);
    [...tiles, ball].forEach((thing) => {
      if (!thing) return;
      scene.remove(thing.root);
      thing.root.traverse(free);
    });
    held = null;
    hovered = null;
  };

  const build = () => {
    clear();
    const tall = width < 640 ? 38 : width < 1100 ? 58 : width < 1600 ? 66 : 82;
    measure.font = `600 ${tall * 0.44}px ${font}`;
    const options = { restitution: 0.18, friction: 0.5, frictionAir: 0.008, density: 0.001, sleepThreshold: 40 };

    walls = [
      Bodies.rectangle(width / 2, height + 200, width + 1200, 400, { isStatic: true, friction: 0.8 }),
      Bodies.rectangle(-190, 0, 400, 12000, { isStatic: true }),
      Bodies.rectangle(width + 190, 0, 400, 12000, { isStatic: true }),
    ];

    // Always the same fall, so the pile is never a bad one.
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const order = tools.map((tool, i) => ({ tool, sort: random(), i })).sort((a, b) => a.sort - b.sort);

    tiles = order.map(({ tool, i }, turn) => {
      const w = Math.max(tall * 1.5, measure.measureText(tool.name).width + tall * 0.9);
      const look = LOOKS[tool.group];
      const body = Bodies.rectangle(
        w / 2 + 12 + random() * (width - w - 24),
        -tall - turn * tall * (width < 640 ? 0.75 : 0.95),
        w,
        tall,
        { ...options, angle: (random() - 0.5) * 1.6, chamfer: { radius: tall * 0.16 } },
      );
      const root = new THREE.Group();
      const [x, y, thick] = [w / UNIT, tall / UNIT, (tall * 0.42) / UNIT];
      const edge = new THREE.MeshStandardMaterial({ color: look.edge, metalness: 0.6, roughness: 0.27 });
      const front = makeFace(x - 0.035, y - 0.035, y * 0.15);
      front.material.map = paintName(tool.name, w, tall, look, font);
      front.material.transparent = false;
      front.position.z = thick / 2 + 0.001;
      root.add(makeBody(x, y, y * 0.17, thick, edge, 0.022), front);
      scene.add(root);
      return { index: i, tool, body, root, front, edge, away: 0, lift: 0, dim: 1, depth: ((turn % 3) - 1) * 0.05 };
    });

    const radius = tall * 0.36;
    const root = new THREE.Mesh(
      new THREE.SphereGeometry(radius / UNIT, 48, 32),
      new THREE.MeshStandardMaterial({ color: "#dd224d", emissive: "#dd224d", emissiveIntensity: 0.35, roughness: 0.3 }),
    );
    root.castShadow = true;
    scene.add(root);
    ball = {
      root,
      body: Bodies.circle(width * 0.7, -tall * 26, radius, { ...options, restitution: 0.62, friction: 0.05 }),
    };

    Composite.add(engine.world, [...walls, ...tiles.map(({ body }) => body), ball.body]);
    if (picked !== null) hold(find(picked));
  };

  const find = (index) => tiles.find((tile) => tile.index === index);

  // A picked tile leaves the pile, and nothing can hit it.
  const hold = (tile) => {
    if (!tile) return;
    Composite.remove(engine.world, tile.body);
    wake();
  };
  const drop = (tile) => {
    if (!tile) return;
    const { x, y } = tile.root.position;
    Body.setPosition(tile.body, { x: x * UNIT, y: height - y * UNIT });
    Body.setAngle(tile.body, -0.12);
    Body.setVelocity(tile.body, { x: 0, y: 0 });
    Sleeping.set(tile.body, false);
    Composite.add(engine.world, tile.body);
  };
  const wake = () => tiles.concat(ball ?? []).forEach(({ body }) => Sleeping.set(body, false));

  const limit = () => {
    for (const { body } of [...tiles, ball]) {
      const speed = Vector.magnitude(body.velocity);
      if (speed > FASTEST) Body.setVelocity(body, Vector.mult(body.velocity, FASTEST / speed));
    }
  };

  const near = (now, goal, passed, speed) => {
    if (isCalm || Math.abs(goal - now) < 0.002) return goal;
    return now + (goal - now) * (1 - Math.exp(-passed / speed));
  };

  const place = (passed) => {
    let isMoving = false;
    const goal = spot();
    for (const tile of tiles) {
      const { body, root, front, edge, tool } = tile;
      const isPicked = picked === tile.index;
      const isOff = group && group !== tool.group && !isPicked;
      const aims = {
        away: isPicked ? 1 : 0,
        lift: held?.tile === tile ? 1 : hovered === tile ? 0.45 : 0,
        dim: isOff ? 0.28 : 1,
      };
      for (const name of Object.keys(aims)) {
        tile[name] = near(tile[name], aims[name], passed, name === "away" ? 170 : 90);
        if (tile[name] !== aims[name]) isMoving = true;
      }
      const away = ramp(tile.away, 0, 1);
      const scale = 1 + away * (goal.scale - 1);
      const x = body.position.x / UNIT;
      const y = (height - body.position.y) / UNIT;
      const z = tile.depth + tile.lift * 0.45;
      if (isPicked) {
        tile.from ??= [x, y, body.angle];
        const [fromX, fromY, angle] = tile.from;
        root.position.set(
          fromX + (goal.x / UNIT - fromX) * away,
          fromY + ((height - goal.y) / UNIT - fromY) * away,
          z + away * 0.9 + Math.sin(away * Math.PI) * 1.4,
        );
        root.rotation.set(0.16 * away, -0.42 * away + (1 - away) * away * 5, -angle * (1 - away));
      } else {
        tile.from = null;
        root.position.set(x, y, z + away * 0.9);
        root.rotation.set(0.16 * away, -0.42 * away, -body.angle);
      }
      root.scale.setScalar(scale);
      front.material.color.setScalar(tile.dim * (1 + tile.lift * 0.12));
      edge.envMapIntensity = tile.dim;
    }
    const { position, angle } = ball.body;
    ball.root.position.set(position.x / UNIT, (height - position.y) / UNIT, 0.05);
    ball.root.rotation.z = -angle;
    return isMoving;
  };

  const render = () => renderer.render(scene, camera);

  const loop = (now) => {
    if (isGone) return;
    const passed = Math.min(60, now - last);
    last = now;
    rest = Math.min(rest + passed, STEP * 3);
    while (rest >= STEP) {
      limit();
      Engine.update(engine, STEP);
      rest -= STEP;
    }
    const isMoving = place(passed);
    render();
    const isAwake = [...tiles, ball].some((thing) => !thing.body.isSleeping && picked !== thing.index);
    frame = isSeen && (isMoving || isAwake || held) ? requestAnimationFrame(loop) : 0;
  };
  const run = () => {
    if (isGone || !isOpen || !isSeen || !width) return;
    if (isCalm) {
      // Let it fall without showing it.
      for (let i = 0; i < 900 && [...tiles, ball].some(({ body }) => !body.isSleeping); i++) Engine.update(engine, STEP);
      place(1000);
      return render();
    }
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  const tileAt = (x, y) => {
    // The picked tile isn't in the pile, but it can be put back.
    const target = spot();
    const shown = picked !== null && find(picked);
    if (shown) {
      const { min, max } = shown.body.bounds;
      if (Math.abs(x - target.x) < ((max.x - min.x) / 2) * target.scale && Math.abs(y - target.y) < 60) return shown;
    }
    const [body] = Query.point(tiles.filter((tile) => tile !== shown).map((tile) => tile.body), { x, y });
    return tiles.find((tile) => tile.body === body);
  };

  const pick = (index) => {
    if (picked === index) return;
    const before = picked;
    picked = index;
    if (before !== null) drop(find(before));
    if (index !== null) hold(find(index));
    run();
  };

  return {
    /** Lets the tiles fall, the first time the visitor gets here. */
    open() {
      isOpen = true;
      run();
    },
    see(value) {
      isSeen = value;
      run();
    },
    pick,
    group(name) {
      group = name;
      wake();
      tiles.forEach(({ tool, body, index }, i) => {
        if (tool.group === name && index !== picked && !isCalm)
          Body.setVelocity(body, { x: ((i % 5) - 2) * 1.6, y: -15 - (i % 3) * 3 });
      });
      run();
    },
    shake() {
      wake();
      [...tiles, ball].forEach(({ body }, i) => {
        Body.setVelocity(body, { x: ((i * 7) % 13) - 6, y: -17 - ((i * 5) % 11) });
        Body.setAngularVelocity(body, (((i * 3) % 7) - 3) * 0.035);
      });
      run();
    },
    hover(x, y) {
      if (held) return true;
      const tile = tileAt(x, y);
      if (tile !== hovered) {
        hovered = tile;
        run();
      }
      return Boolean(tile);
    },
    grab(x, y) {
      const tile = tileAt(x, y);
      const body = tile ? tile.body : Query.point([ball.body], { x, y })[0];
      if (!body) return false;
      held = { tile, start: [x, y], isMoved: false };
      if (!tile || tile.index !== picked) {
        wake();
        const offset = Vector.rotate(Vector.sub({ x, y }, body.position), -body.angle);
        held.string = Constraint.create({
          pointA: { x, y },
          bodyB: body,
          pointB: Vector.rotate(offset, body.angle),
          stiffness: 0.16,
          damping: 0.08,
          length: 0,
        });
        Composite.add(engine.world, held.string);
      }
      run();
      return true;
    },
    drag(x, y) {
      if (!held) return;
      if (Math.hypot(x - held.start[0], y - held.start[1]) > 6) held.isMoved = true;
      if (held.string) held.string.pointA = { x, y };
      run();
    },
    release(isTap = true) {
      if (!held) return;
      const { tile, string, isMoved } = held;
      if (string) Composite.remove(engine.world, string);
      held = null;
      if (isTap && !isMoved && tile) onPick(tile.index === picked ? null : tile.index);
      run();
    },
    resize(w, h) {
      if (w === width && h === height) return;
      const isNew = w !== width;
      [width, height] = [w, h];
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      const [x, y] = [w / UNIT, h / UNIT];
      // The eye is above the pile, and what is at depth 0 stays exactly in place.
      const up = 1.2;
      const [near, far] = [1, 40];
      const k = near / DISTANCE;
      camera.position.set(x / 2, y / 2 + up, DISTANCE);
      camera.projectionMatrix.makePerspective((-x / 2) * k, (x / 2) * k, (y / 2 - up) * k, (-y / 2 - up) * k, near, far);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      wall.scale.set(x * 1.3, y * 1.3, 1);
      wall.position.set(x / 2, y / 2, wall.position.z);
      key.position.set(x / 2 - 2.5, y / 2 + 5, 8);
      key.target.position.set(x / 2, y / 2, 0);
      const reach = Math.max(x, y) * 0.62;
      Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 22 });
      key.shadow.camera.updateProjectionMatrix();
      if (isNew) build();
      else Body.setPosition(walls[0], { x: w / 2, y: h + 200 });
      wake();
      run();
    },
    dispose() {
      isGone = true;
      cancelAnimationFrame(frame);
      clear();
      Engine.clear(engine);
      free(wall);
      scene.environment.dispose();
      renderer.dispose();
    },
  };
};
