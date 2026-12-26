"use client";

import { useAnimationFrame, useReducedMotion } from "motion/react";
import { useRef } from "react";

const R = 190;
const C = 220;
const TILT = 0.35;
const rad = Math.PI / 180;

const hubs = [
  { name: "Dubai", lat: 25.2, lon: 55.3 },
  { name: "New York", lat: 40.7, lon: -74 },
  { name: "London", lat: 51.5, lon: -0.1 },
  { name: "Singapore", lat: 1.3, lon: 103.8 },
  { name: "Tokyo", lat: 35.7, lon: 139.7 },
];

function project(lat: number, lon: number, turn: number, lift = 1) {
  const a = lon * rad + turn;
  const x = Math.cos(lat * rad) * Math.sin(a);
  const y = Math.sin(lat * rad);
  const z = Math.cos(lat * rad) * Math.cos(a);
  return {
    x: C + R * lift * x,
    y: C - R * lift * (y * Math.cos(TILT) - z * Math.sin(TILT)),
    z: y * Math.sin(TILT) + z * Math.cos(TILT),
  };
}

/** A line through the points, broken wherever it passes behind the globe. */
function visible(points: { x: number; y: number; z: number }[]) {
  let pen = "M";
  let d = "";
  for (const p of points) {
    if (p.z < 0) {
      pen = "M";
      continue;
    }
    d += `${pen}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    pen = "L";
  }
  return d;
}

const steps = (from: number, to: number, by: number) =>
  Array.from({ length: Math.round((to - from) / by) + 1 }, (_, i) => from + i * by);

function drawGrid(turn: number) {
  const meridians = steps(0, 330, 30).map((lon) =>
    visible(steps(-90, 90, 6).map((lat) => project(lat, lon, turn))),
  );
  const parallels = steps(-60, 60, 30).map((lat) =>
    visible(steps(0, 360, 6).map((lon) => project(lat, lon, turn))),
  );
  return [...meridians, ...parallels].join("");
}

/** Routes rise off the surface between Dubai and each other hub. */
function drawRoute(to: (typeof hubs)[number], turn: number) {
  const from = hubs[0];
  return visible(
    steps(0, 1, 0.04).map((t) =>
      project(
        from.lat + (to.lat - from.lat) * t,
        from.lon + (to.lon - from.lon) * t,
        turn,
        1 + Math.sin(Math.PI * t) * 0.16,
      ),
    ),
  );
}

const START = -40 * rad;

export function Globe() {
  const reduced = useReducedMotion();
  const turn = useRef(START);
  const drag = useRef<number | null>(null);
  const grid = useRef<SVGPathElement>(null);
  const routes = useRef<(SVGPathElement | null)[]>([]);
  const pins = useRef<(SVGGElement | null)[]>([]);

  function draw() {
    grid.current?.setAttribute("d", drawGrid(turn.current));
    routes.current.forEach((path, i) => path?.setAttribute("d", drawRoute(hubs[i + 1], turn.current)));
    pins.current.forEach((pin, i) => {
      const p = project(hubs[i].lat, hubs[i].lon, turn.current);
      pin?.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      pin?.setAttribute("opacity", p.z > 0.08 ? "1" : "0");
    });
  }

  useAnimationFrame((_, delta) => {
    if (reduced || drag.current !== null) return;
    turn.current += Math.min(delta, 60) * 0.0001;
    draw();
  });

  return (
    <div>
      <svg
        viewBox="0 0 440 440"
        className="mx-auto block w-full max-w-[520px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
        role="img"
        aria-label="A rotating globe with routes from Dubai to New York, London, Singapore and Tokyo"
        onPointerDown={(e) => {
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          turn.current += (e.clientX - drag.current) * 0.007;
          drag.current = e.clientX;
          draw();
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      >
        <circle cx={C} cy={C} r={R} fill="#1d4749" />
        <circle cx={C} cy={C} r={R} fill="none" stroke="#9fd6d2" strokeWidth="3" />
        <path ref={grid} d={drawGrid(START)} fill="none" stroke="#9fd6d2" strokeWidth="1.2" opacity="0.6" />
        {hubs.slice(1).map((hub, i) => (
          <path
            key={hub.name}
            ref={(el) => { routes.current[i] = el; }}
            d={drawRoute(hub, START)}
            fill="none"
            stroke="#ffc62b"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ))}
        {hubs.map((hub, i) => {
          const p = project(hub.lat, hub.lon, START);
          return (
            <g
              key={hub.name}
              ref={(el) => { pins.current[i] = el; }}
              transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}
              opacity={p.z > 0.08 ? 1 : 0}
            >
              <circle r="7" fill="#fff" stroke="#12192a" strokeWidth="3" />
              <text y="-14" textAnchor="middle" fill="#fff" stroke="#1d4749" strokeWidth="5" paintOrder="stroke" fontSize="17" fontWeight="600">
                {hub.name}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-4 text-center font-medium">Drag to spin it. The same idea, redrawn for this page.</p>
    </div>
  );
}
