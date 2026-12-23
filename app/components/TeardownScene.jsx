import { useTransform } from "motion/react";
import * as m from "motion/react-m";

// Everything is sized in em, so the font size of the stage scales the scene.
// The top layer is a 1200px wide screenshot: 18.75px of it are 1em.
const WIDTH = 64;
const HEIGHT = 40;
const px = (value) => `${value / 18.75}em`;
const SHOT = "/trendlama-product.webp";

const mix = (a, b, amount) => a + (b - a) * amount;
const clamp01 = (value) => Math.max(0, Math.min(1, value));

/** 0 before `from`, 1 after `to`, and eased in between. */
export const ramp = (value, from, to) => {
  const x = clamp01((value - from) / (to - from));
  return x * x * (3 - 2 * x);
};

// The whole scene is worked out from one number, the scroll position:
// it opens, stays open for a moment, visits each layer and closes again.
const open = (t) => ramp(t, 0.05, 0.2) * (1 - ramp(t, 0.86, 0.95));
const dive = (t) => ramp(t, 0.29, 0.35) * (1 - ramp(t, 0.84, 0.9));
const focus = (t) =>
  ramp(t, 0.43, 0.49) + ramp(t, 0.56, 0.62) + ramp(t, 0.7, 0.76);
const tilt = (t) => mix(56, 40, dive(t)) * open(t);
const turn = (t) => mix(-34, -17, dive(t)) * open(t);

const zoom = (t) => mix(1.06, mix(0.74, 1, dive(t)), open(t));
const shiftX = (t) => mix(0, mix(-4, -2, dive(t)), open(t));
const shiftY = (t) => mix(0, mix(1, -3, dive(t)), open(t));

const layerHeight = (t, index) => {
  const apart = (1.5 - index) * 15;
  const away = focus(t) - index;
  // Layers that were visited fly up and out of the way.
  const visiting = away > 0 ? away * 30 : away * 19;
  return mix(-index * 1.2, mix(apart, visiting, dive(t)), open(t));
};

// Hidden parts are taken out completely. Chrome can draw them in front of the
// closed page when only opacity or position hides them.
const useShown = (t, isShown) =>
  useTransform(t, (v) => (isShown(v) ? "visible" : "hidden"));

const layerOpacity = (t, index) =>
  1 - dive(t) * clamp01((focus(t) - index) * 1.6);

// A slab with a visible front and left edge, like one layer of a burger.
const Layer = ({ t, index, className = "xray", edge = "#8fbb2c", children, loose }) => {
  const transform = useTransform(
    t,
    (v) => `translate3d(0, 0, ${layerHeight(v, index)}em)`,
  );
  const opacity = useTransform(t, (v) => layerOpacity(v, index));
  const visibility = useShown(
    t,
    (v) => layerOpacity(v, index) > 0.01 && (index === 0 || open(v) > 0.01),
  );
  const edges = useShown(t, (v) => layerOpacity(v, index) > 0.01 && open(v) > 0.01);
  const shade = useTransform(
    t,
    (v) => 0.72 * dive(v) * clamp01(index - focus(v)),
  );
  const dim = (
    <m.span style={{ opacity: shade }} className="absolute inset-0 rounded-[inherit] bg-[#150f23]" />
  );

  return (
    <m.div
      style={{ transform, visibility, width: `${WIDTH}em`, height: `${HEIGHT}em` }}
      className="absolute left-0 top-0 [transform-style:preserve-3d]"
    >
      <m.div
        style={{ opacity }}
        className={`absolute inset-0 overflow-hidden rounded-[1em] ${className}`}
      >
        {children}
        {dim}
      </m.div>
      <m.div
        style={{ opacity, visibility: edges, backgroundColor: edge }}
        className="absolute bottom-0 left-[0.8em] right-[0.8em] h-[1.2em] origin-bottom [transform:rotateX(90deg)]"
      >
        {dim}
      </m.div>
      <m.div
        style={{ opacity, visibility: edges, backgroundColor: edge }}
        className="absolute bottom-[0.8em] left-0 top-[0.8em] w-[1.2em] origin-left [transform:rotateY(90deg)]"
      >
        {dim}
      </m.div>
      {loose}
    </m.div>
  );
};

// Parts of the screenshot that come loose: where they are, how high they rise
// and how far they drift, in em.
const parts = [
  { box: [0, 0, 1200, 65], rise: 3, drift: [0, -3] },
  { box: [32, 149, 574, 601], rise: 5, drift: [-3, 1] },
  { box: [660, 142, 508, 126], rise: 8, drift: [2, -1] },
  { box: [660, 402, 512, 90], rise: 5.5, drift: [3, 0] },
  { box: [664, 582, 252, 66], rise: 4, drift: [0, 1.5], round: true },
  { box: [920, 582, 252, 66], rise: 9, drift: [2.5, 1.5], round: true, isButton: true },
];

const place = ([left, top, width, height]) => ({
  left: px(left),
  top: px(top),
  width: px(width),
  height: px(height),
});

const Part = ({ t, box, rise, drift, round, isButton }) => {
  const transform = useTransform(t, (v) => {
    const lift = open(v) * mix(1, 0.55, dive(v));
    // Buy now is pressed just before the order leaves.
    const pressed = isButton ? ramp(v, 0.375, 0.4) : 0;
    const wobble = Math.sin(open(v) * Math.PI) * (drift[0] || 2);
    return `translate3d(${drift[0] * lift}em, ${drift[1] * lift}em, ${
      0.06 + rise * lift * (1 - pressed)
    }em) rotateZ(${wobble}deg)`;
  });
  const opacity = useTransform(t, (v) => layerOpacity(v, 0));
  const boxShadow = useTransform(
    t,
    (v) => `0 ${1.2 * open(v)}em ${2.4 * open(v)}em rgb(31 22 51 / ${0.28 * open(v)})`,
  );
  return (
    <m.span
      style={{
        ...place(box),
        transform,
        opacity,
        boxShadow,
        backgroundImage: `url(${SHOT})`,
        backgroundSize: `${WIDTH}em ${HEIGHT}em`,
        backgroundPosition: `-${px(box[0])} -${px(box[1])}`,
      }}
      className={`absolute block bg-white ${round ? "rounded-full" : "rounded-[0.4em]"}`}
    />
  );
};

const Interface = ({ t }) => {
  const opacity = useTransform(t, (v) => ramp(open(v), 0, 0.25));
  return (
    <>
      <span
        style={{ backgroundImage: `url(${SHOT})` }}
        className="absolute inset-0 bg-white bg-[length:100%_100%]"
      />
      {/* What stays behind when the parts lift off. */}
      <m.span style={{ opacity }} className="absolute inset-0">
        {parts.map(({ box, round }) => (
          <span
            key={box.join()}
            style={place(box)}
            className={`absolute border-[0.15em] border-dashed border-[#a9a3bd] bg-[#f5f3fa] ${
              round ? "rounded-full" : "rounded-[0.4em]"
            }`}
          />
        ))}
      </m.span>
    </>
  );
};

const LayerTitle = ({ children, note }) => (
  <span className="flex items-baseline justify-between border-b-[0.15em] border-ink px-[2.4em] py-[1.3em]">
    <span className="font-display text-[3.4em] font-extrabold leading-none tracking-[-0.02em]">
      {children}
    </span>
    <span className="font-code text-[1.9em] leading-none">{note}</span>
  </span>
);

const Bag = () => (
  <>
    <LayerTitle note="localStorage">Bag</LayerTitle>
    <pre className="px-[1em] pt-[0.9em] font-code text-[2.7em] font-semibold leading-[1.42]">
      {`{
  id: 113,
  size: "M",
  color: "orange",
  quantity: 1
}`}
    </pre>
    <span className="absolute right-[1.2em] top-[4.7em] border-[0.07em] border-dashed border-ink px-[0.6em] py-[0.35em] font-code text-[2.1em] leading-tight">
      no price here
    </span>
  </>
);

const money = (cents) => `$${(cents / 100).toFixed(2)}`;

const Server = ({ t }) => {
  // Same sum as the store: under $100, shipping is $10.
  const total = useTransform(t, (v) => money(Math.round(5290 * ramp(v, 0.61, 0.665))));
  return (
    <>
      <LayerTitle note="POST /api/orders">Server</LayerTitle>
      <span className="block w-[38em] px-[2.4em] pt-[2.4em] font-code">
        <span className="flex justify-between text-[2.1em] leading-[1.9]">
          <span>price</span>
          <span>{money(4290)}</span>
        </span>
        <span className="flex justify-between text-[2.1em] leading-[1.9]">
          <span>shipping</span>
          <span>{money(1000)}</span>
        </span>
        <span className="mt-[1.2em] block border-t-[0.15em] border-ink pt-[1.6em]">
          <m.span className="block font-display text-[8.4em] font-extrabold leading-none tracking-[-0.03em] [font-variant-numeric:tabular-nums]">
            {total}
          </m.span>
        </span>
      </span>
    </>
  );
};

const Database = ({ t }) => {
  // Both change at the same moment, because they are one transaction.
  const saved = (v) => (v > 0.79 ? 1 : 0);
  const left = useTransform(t, (v) => String(1 - saved(v)));
  const after = useTransform(t, saved);
  const before = useTransform(t, (v) => 1 - saved(v));
  return (
    <>
      <LayerTitle note="MongoDB">Database</LayerTitle>
      <span className="absolute inset-x-[2.4em] bottom-[2.4em] top-[9.6em] border-[0.15em] border-dashed border-ink">
        <span className="absolute left-[0.8em] top-[-0.75em] bg-canvas px-[0.4em] font-code text-[1.7em] leading-[1.5]">
          one transaction
        </span>
        <span className="absolute bottom-0 left-0 top-0 flex w-[24em] flex-col justify-center border-r-[0.15em] border-ink pl-[2.4em] font-code">
          <span className="text-[2em]">size M left</span>
          <m.span className="font-display text-[13em] font-extrabold leading-none tracking-[-0.03em]">
            {left}
          </m.span>
        </span>
        <span className="absolute left-[26.4em] top-[2.6em] font-code">
          <span className="block text-[2em]">orders</span>
          <span className="relative mt-[0.3em] block h-[1.3em] w-[8em] font-display text-[4.2em] font-extrabold leading-none tracking-[-0.02em]">
            <m.span style={{ opacity: before }} className="absolute left-0 top-0">
              waiting
            </m.span>
            <m.span style={{ opacity: after }} className="absolute left-0 top-0">
              saved
            </m.span>
          </span>
        </span>
      </span>
    </>
  );
};

// The sweatshirt being bought. It stays in front of the reader while the
// layers rise past it, which looks like it falls through them.
const Order = ({ t }) => {
  const opacity = useTransform(t, (v) => ramp(v, 0.4, 0.425) * (1 - ramp(v, 0.835, 0.86)));
  const visibility = useShown(t, (v) => v > 0.4 && v < 0.86);
  const transform = useTransform(t, (v) => {
    const step = focus(v) % 1;
    const fall = Math.sin(step * Math.PI);
    return `translate3d(0, 0, ${3.2 + fall * 5}em) rotateZ(${fall * -14}deg) scale(${mix(
      0.6,
      1,
      ramp(v, 0.4, 0.43),
    )})`;
  });
  return (
    <m.span
      style={{
        opacity,
        visibility,
        transform,
        backgroundImage: `url(${SHOT})`,
        backgroundSize: `${WIDTH * 0.72}em ${HEIGHT * 0.72}em`,
        backgroundPosition: "-6.2em -13.4em",
      }}
      className="absolute left-[48.4em] top-[23.4em] block h-[13em] w-[13em] rounded-[1em] border-[0.35em] border-white shadow-[0_2em_3em_rgb(31_22_51/0.45)]"
    />
  );
};

// Dashed lines through the corners, as in an exploded drawing.
const Axis = ({ t, left, top }) => {
  const opacity = useTransform(t, (v) => 0.7 * ramp(open(v), 0.5, 1) * (1 - dive(v)));
  const visibility = useShown(t, (v) => open(v) > 0.5 && dive(v) < 1);
  return (
    <m.span
      style={{ opacity, visibility, left: `${left}em`, top: `${top}em` }}
      className="absolute block h-[45em] w-0 origin-top border-l-[0.18em] border-dashed border-xray [transform:translateZ(22.5em)_rotateX(-90deg)]"
    />
  );
};

const PERSPECTIVE = 170;
const radians = (degrees) => (degrees * Math.PI) / 180;

// Where the right corner of a layer ends up on screen, in em from the center.
// The labels are flat text placed there, so they stay sharp and readable.
const cornerOf = (t, index) => {
  const [a, b, size] = [radians(turn(t)), radians(tilt(t)), zoom(t)];
  const [x, y, z] = [WIDTH / 2, HEIGHT / 2, layerHeight(t, index)];
  const turned = x * Math.sin(a) + y * Math.cos(a);
  const depth = turned * Math.sin(b) + z * Math.cos(b);
  const near = PERSPECTIVE / (PERSPECTIVE - depth);
  return {
    x: near * (shiftX(t) + size * (x * Math.cos(a) - y * Math.sin(a))),
    y: near * (shiftY(t) + size * (turned * Math.cos(b) - z * Math.sin(b))),
  };
};

const labels = [
  ["Interface", "React"],
  ["Bag", "Zustand"],
  ["Server", "/api/orders"],
  ["Database", "MongoDB"],
];

const Label = ({ t, index, name, note }) => {
  const opacity = useTransform(t, (v) => ramp(open(v), 0.7, 1) * (1 - dive(v)));
  const transform = useTransform(t, (v) => {
    const { x, y } = cornerOf(v, index);
    return `translate(${x}em, ${y}em)`;
  });
  return (
    <m.div style={{ opacity, transform }} className="absolute left-1/2 top-1/2 hidden lg:block">
      <span className="absolute left-[1.5em] top-0 block h-px w-[2.5em] bg-ink" />
      <span className="absolute left-[2.8em] top-[-0.7em] block w-max text-[1.7em] leading-tight">
        <span className="block font-bold">{name}</span>
        <span className="block font-code text-[0.85em] text-muted">{note}</span>
      </span>
    </m.div>
  );
};

const TeardownScene = ({ t }) => {
  const transform = useTransform(
    t,
    (v) =>
      `translate(${shiftX(v)}em, ${shiftY(v)}em) scale(${zoom(v)}) rotateX(${tilt(v)}deg) rotateZ(${turn(v)}deg)`,
  );

  return (
    <div
      aria-hidden="true"
      style={{ perspective: `${PERSPECTIVE}em` }}
      className="absolute inset-0 flex items-center justify-center text-[min(1.3vw,1.05svh)] leading-normal max-lg:[mask-image:linear-gradient(#000_84%,transparent)] lg:text-[min(0.8vw,1.3svh)]"
    >
      <m.div
        style={{ transform, width: `${WIDTH}em`, height: `${HEIGHT}em` }}
        className="relative shrink-0 [transform-style:preserve-3d]"
      >
        <Layer t={t} index={3}>
          <Database t={t} />
        </Layer>
        <Layer t={t} index={2}>
          <Server t={t} />
        </Layer>
        <Layer t={t} index={1}>
          <Bag />
        </Layer>
        <Layer
          t={t}
          index={0}
          className="bg-white"
          edge="#bdb6cf"
          loose={parts.map((part) => (
            <Part key={part.box.join()} t={t} {...part} />
          ))}
        >
          <Interface t={t} />
        </Layer>
        {[1, WIDTH - 1].map((left) =>
          [1, HEIGHT - 1].map((top) => (
            <Axis key={`${left}/${top}`} t={t} left={left} top={top} />
          )),
        )}
        <Order t={t} />
      </m.div>
      {labels.map(([name, note], index) => (
        <Label key={name} t={t} index={index} name={name} note={note} />
      ))}
    </div>
  );
};

export default TeardownScene;
