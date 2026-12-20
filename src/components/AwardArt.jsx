/**
 * Animated illustrations shown on award cards in place of certificate scans.
 * Choose one per award in src/data/achievements.js with the `art` field:
 * 'powertrain' | 'circuit' | 'cell'
 */
const scenes = {
  powertrain: (
    <>
      <path d="M62 128H50q-8 0-8-8V98q0-9 9-11l37-8 30-31q6-6 15-6h55q9 0 15 6l28 31 34 7q13 3 13 15v19q0 8-8 8h-12M106 128h108" />
      <path d="M104 79h118M160 42v37" />
      <rect x="112" y="92" width="72" height="24" rx="5" />
      <path className="gold art-flow" d="M120 104h56M184 104h52v12" />
      {[84, 236].map((x) => (
        <g key={x} className="art-spin">
          <circle cx={x} cy="128" r="21" />
          <circle className="gold" cx={x} cy="128" r="5" />
          <path d={`M${x - 21} 128h14M${x + 7} 128h14M${x} 107v14M${x} 135v14`} />
        </g>
      ))}
      <path className="art-flow" d="M20 158h280" />
    </>
  ),
  circuit: (
    <>
      <path d="M50 84V50h36l6-11 10 22 10-22 10 22 10-22 6 11h28M166 50V30h24l5-9 9 18 9-18 9 18 5-9h29v20M166 50v20h38M214 70h42V50M204 58v24M214 58v24M256 50h24v34M280 112v34H50v-34" />
      <path d="M34 84h32M42 94h16M34 103h32M42 112h16" />
      <circle cx="280" cy="98" r="14" />
      <path className="gold" d="M275 98h10M280 93v10" />
      <path className="gold art-flow" d="M50 146h230" />
      <circle className="gold art-pulse" cx="166" cy="50" r="5" />
      <circle className="gold art-pulse" cx="256" cy="50" r="5" />
    </>
  ),
  cell: (
    <>
      <rect x="54" y="42" width="212" height="112" rx="12" />
      <path d="M92 42V24h136v18M72 58v80M84 58v80M96 58v80M224 58v80M236 58v80M248 58v80" />
      <path strokeDasharray="5 7" d="M160 50v96" />
      <path className="gold art-flow" d="M92 24h136" />
      {[70, 98, 126].map((y, i) => (
        <g key={y} className="art-ion" style={{ animationDelay: `${i * -1.1}s` }}>
          <circle className="gold" cx="114" cy={y} r="9" />
          <path className="ink" d={`M110 ${y}h8M114 ${y - 4}v8`} />
        </g>
      ))}
    </>
  ),
};

export default function AwardArt({ name, year }) {
  return (
    <div className="award-ph award-art" aria-hidden="true">
      <svg viewBox="0 0 320 180" focusable="false">{scenes[name]}</svg>
      <span>{year}</span>
    </div>
  );
}
