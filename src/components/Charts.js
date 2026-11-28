import React from "react";
import {Counter} from "./Motion";

// Fig. 1: tenure timeline. rows: {key, label, sub, start: Date, end: Date, kind, current, approx}
export function Timeline({rows, now}) {
  const startYear = Math.min(...rows.map(r => r.start.getFullYear()));
  const axisStart = new Date(startYear, 0, 1);
  const axisEnd = new Date(now.getFullYear() + 1, 0, 1);
  const span = axisEnd - axisStart;
  const pos = d => ((d - axisStart) / span) * 100;
  const years = [];
  for (let y = startYear; y <= now.getFullYear(); y++) years.push(y);

  return (
    <div className="tl">
      <div className="tl-overlay" aria-hidden="true">
        {years.map(y => (
          <span
            className="tl-grid"
            key={y}
            style={{left: `${pos(new Date(y, 0, 1))}%`}}
          />
        ))}
        <span className="tl-today" style={{left: `${pos(now)}%`}}>
          <em>Today</em>
        </span>
      </div>
      <ul className="tl-rows">
        {rows.map((r, i) => (
          <li className="tl-row" key={r.key} style={{"--i": i}}>
            <div className="tl-label">
              <b>{r.label}</b>
              <span>{r.sub}</span>
            </div>
            <div className="tl-track">
              <span
                className={`tl-bar tl-${r.kind}${
                  r.current ? " is-current" : ""
                }${r.approx ? " is-approx" : ""}`}
                style={{
                  left: `${pos(r.start)}%`,
                  width: `${Math.max(pos(r.end) - pos(r.start), 0.8)}%`
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="tl-axis" aria-hidden="true">
        <span />
        <div className="tl-track">
          {years.map(y => (
            <span key={y} style={{left: `${pos(new Date(y, 0, 1))}%`}}>
              {y}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Fig. 2: horizontal bars, labels above, 0-100 scale.
export function Bars({items}) {
  const sorted = [...items].sort((a, b) => b.value - a.value);
  return (
    <div className="bars">
      <div className="bars-overlay" aria-hidden="true">
        {[0, 25, 50, 75, 100].map(t => (
          <span key={t} style={{left: `${t}%`}}>
            <em>{t}</em>
          </span>
        ))}
      </div>
      <ul>
        {sorted.map((it, i) => (
          <li key={it.name} className="bar-row" style={{"--i": i}}>
            <span className="bar-label">{it.name}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{width: `${it.value}%`}} />
              <span className="bar-val" style={{left: `${it.value}%`}}>
                <Counter value={it.value} />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
