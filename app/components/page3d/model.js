import * as THREE from "three";
import { PAGE, pieces } from "./pieces";

// The page is 3.2 wide in the scene.
const UNIT = 3.2 / PAGE.width;
const THICK = 0.035;
const CARD = { width: 2.5, height: 1.62 };

const roundedRect = (width, height, round) => {
  const [x, y] = [width / 2, height / 2];
  const r = Math.max(0.004, Math.min(round, x, y));
  const shape = new THREE.Shape();
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, Math.PI / 2);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return shape;
};

/** A flat picture. `area` is the part of the picture it shows, from 0 to 1. */
export const makeFace = (width, height, round, [u, v, uSize, vSize] = [0, 0, 1, 1]) => {
  const geometry = new THREE.ShapeGeometry(roundedRect(width, height, round), 12);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(
      i,
      u + (position.getX(i) / width + 0.5) * uSize,
      1 - (v + (0.5 - position.getY(i) / height) * vSize),
    );
  }
  // Pictures keep their own colours: the light only touches the edges.
  return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ toneMapped: false }));
};

export const makeBody = (width, height, round, thick, material, bevel = 0.006) => {
  const geometry = new THREE.ExtrudeGeometry(
    roundedRect(width - bevel * 2, height - bevel * 2, round - bevel),
    { depth: thick - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 12 },
  );
  geometry.translate(0, 0, -thick / 2 + bevel);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  return mesh;
};

// The code on the back of a piece, painted with the fonts of the site.
const paintCode = ({ file, code, mark }, font) => {
  const canvas = document.createElement("canvas");
  const [width, height] = [1500, (1500 * CARD.height) / CARD.width];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#15151a";
  ctx.fillRect(0, 0, width, height);
  ctx.textBaseline = "middle";

  ctx.font = `500 40px ${font}`;
  ctx.fillStyle = "#a3a2ab";
  ctx.fillText(file, 78, 84);
  ctx.fillStyle = "#2c2c34";
  ctx.fillRect(0, 154, width, 3);

  const step = (height - 220) / code.length;
  // Any spacing at all stops the font from joining => into one arrow.
  ctx.letterSpacing = "0.4px";
  code.forEach((line, i) => {
    const y = 192 + step * (i + 0.5);
    const isMarked = i === mark;
    if (isMarked) {
      ctx.fillStyle = "#2a1820";
      ctx.fillRect(0, y - step / 2, width, step);
      ctx.fillStyle = "#dd224d";
      ctx.fillRect(0, y - step / 2, 12, step);
    }
    ctx.font = `${isMarked ? 700 : 500} 50px ${font}`;
    ctx.fillStyle = isMarked ? "#ffffff" : "#b9b8c1";
    ctx.fillText(line, 78, y);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

/** The page, its pieces and the code cards. The scene moves them. */
export const createPage = (font) => {
  const edge = new THREE.MeshStandardMaterial({ color: "#8f9098", metalness: 0.55, roughness: 0.28 });
  const dark = new THREE.MeshStandardMaterial({ color: "#26262d", metalness: 0.7, roughness: 0.3 });

  const page = new THREE.Group();
  const [width, height] = [PAGE.width * UNIT, PAGE.height * UNIT];
  page.add(makeBody(width, height, 0.045, 0.06, dark));
  const front = makeFace(width - 0.012, height - 0.012, 0.04);
  front.position.z = 0.0305;
  const back = makeFace(width - 0.012, height - 0.012, 0.04);
  back.position.z = -0.0305;
  back.rotation.y = Math.PI;
  page.add(front, back);

  // Shadows of the pieces, on top of the picture.
  const shadow = new THREE.Mesh(
    front.geometry,
    new THREE.ShadowMaterial({ opacity: 0.32, transparent: true, depthWrite: false }),
  );
  shadow.position.z = 0.0315;
  shadow.receiveShadow = true;
  page.add(shadow);

  const parts = pieces.map((piece) => {
    const [x, y, w, h] = piece.box;
    const area = [x / PAGE.width, y / PAGE.height, w / PAGE.width, h / PAGE.height];
    const size = [w * UNIT, h * UNIT];
    const root = new THREE.Group();
    const tile = new THREE.Group();
    const face = makeFace(...size, piece.round * UNIT, area);
    face.position.z = THICK / 2 + 0.0008;
    tile.add(makeBody(...size, piece.round * UNIT, THICK, edge), face);
    root.add(tile);

    let card;
    if (piece.code) {
      card = new THREE.Group();
      const text = makeFace(CARD.width - 0.012, CARD.height - 0.012, 0.05);
      text.material.map = paintCode(piece, font);
      text.position.z = 0.0308;
      card.add(makeBody(CARD.width, CARD.height, 0.056, 0.06, dark), text);
      card.rotation.y = Math.PI;
      root.add(card);
    }
    return {
      ...piece,
      root,
      tile,
      face,
      card,
      size,
      home: new THREE.Vector3(
        (x + w / 2 - PAGE.width / 2) * UNIT,
        (PAGE.height / 2 - y - h / 2) * UNIT,
        // Sunk into the page, so the closed page is flat.
        0.0312 - THICK / 2,
      ),
    };
  });
  return { page, front, back, shadow, parts, cardHeight: CARD.height };
};
