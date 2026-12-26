"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const accounts = ["Cash", "Bank 1", "Bank 2"];
const tags = ["Meal", "Snacks", "Medical", "Clothing", "Entertainment"];
const accountY = [90, 210, 330];
const tagY = [42, 126, 210, 294, 378];
const X1 = 128;
const X2 = 330;

type Coin = { id: number; from: number; to: number };

const route = (from: number, to: number) =>
  `M${X1} ${accountY[from]} C${X1 + 100} ${accountY[from]} ${X2 - 100} ${tagY[to]} ${X2} ${tagY[to]}`;

function MovingCoin({ coin, onLand }: { coin: Coin; onLand: (coin: Coin) => void }) {
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  const land = useRef(onLand);

  useEffect(() => {
    land.current = onLand;
  }, [onLand]);

  useEffect(() => {
    const line = path.current;
    if (!line) return;
    const length = line.getTotalLength();
    const run = animate(0, length, {
      duration: 1.1,
      ease: [0.5, 0, 0.3, 1],
      onUpdate: (at) => {
        const p = line.getPointAtLength(at);
        dot.current?.setAttribute("transform", `translate(${p.x} ${p.y})`);
      },
      onComplete: () => land.current(coin),
    });
    return () => run.stop();
  }, [coin]);

  return (
    <>
      <path ref={path} d={route(coin.from, coin.to)} fill="none" stroke="#ffc62b" strokeWidth="3" />
      <g ref={dot} transform={`translate(${X1} ${accountY[coin.from]})`}>
        <circle r="13" fill="#ffc62b" stroke="#12192a" strokeWidth="3" />
        <path d="M-4 -5h9M-4 -1h9M-3 -5c8 0 8 7 0 7l6 5" fill="none" stroke="#12192a" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </>
  );
}

/** Pick an account, press a tag, and watch the entry land in the report. */
export function Flows() {
  const reduced = useReducedMotion();
  const [account, setAccount] = useState(0);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [totals, setTotals] = useState([3, 2, 1, 1, 2]);
  const nextId = useRef(0);

  const land = (coin: Coin) => {
    setCoins((all) => all.filter((c) => c.id !== coin.id));
    setTotals((all) => all.map((n, i) => (i === coin.to ? n + 1 : n)));
  };

  const log = (to: number) => {
    const coin = { id: nextId.current++, from: account, to };
    if (reduced) land(coin);
    else setCoins((all) => [...all, coin]);
  };

  return (
    <div>
      <div className="relative aspect-[500/420] w-full">
        <svg viewBox="0 0 500 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {accountY.flatMap((_, a) =>
            tagY.map((_, t) => (
              <path
                key={`${a}-${t}`}
                d={route(a, t)}
                fill="none"
                stroke="#fff"
                strokeWidth={a === account ? 2.5 : 1.5}
                opacity={a === account ? 0.75 : 0.18}
              />
            )),
          )}
          {coins.map((coin) => <MovingCoin key={coin.id} coin={coin} onLand={land} />)}
        </svg>

        {accounts.map((name, a) => (
          <button
            key={name}
            type="button"
            aria-pressed={a === account}
            onClick={() => setAccount(a)}
            style={{ top: `${(accountY[a] / 420) * 100}%`, width: `${(X1 / 500) * 100}%` }}
            className="absolute left-0 min-h-14 -translate-y-1/2 cursor-pointer rounded-xl border-2 border-white/40 px-2 font-display text-lg font-bold text-white transition-colors hover:border-white aria-pressed:border-sun aria-pressed:bg-sun aria-pressed:text-ink sm:min-h-20 sm:text-xl"
          >
            {name}
          </button>
        ))}

        {tags.map((name, t) => (
          <button
            key={name}
            type="button"
            onClick={() => log(t)}
            aria-label={`Log ${name} from ${accounts[account]}. ${totals[t]} logged.`}
            style={{ top: `${(tagY[t] / 420) * 100}%`, left: `${(X2 / 500) * 100}%` }}
            className="absolute right-0 flex min-h-11 -translate-y-1/2 cursor-pointer items-center justify-between gap-1 rounded-xl bg-white px-1.5 text-left text-[13px] font-semibold text-ink hover:bg-linen sm:min-h-14 sm:px-4 sm:text-base"
          >
            {name}
            <motion.span
              key={totals[t]}
              initial={{ scale: 1.7 }}
              animate={{ scale: 1 }}
              className="font-display text-lg font-bold tabular-nums sm:text-xl"
            >
              {totals[t]}
            </motion.span>
          </button>
        ))}
      </div>
      <p className="mt-5 font-medium">Pick an account, then press a tag to log a sample expense.</p>
    </div>
  );
}
