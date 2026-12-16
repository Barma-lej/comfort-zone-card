import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
    /* In a sections view with a fixed row count the grid cell has a fixed height:
       fill it and scroll inside instead of spilling over the card below. */
    height: 100%;
    --czc-ok: var(--success-color, #4caf50);
    --czc-warn: var(--warning-color, #ff9800);
    --czc-bad: var(--error-color, #f44336);
    --czc-out: var(--info-color, #039be5);
  }
  ha-card {
    display: block;
    /* Everything below is sized relative to the card's own width. */
    container-type: inline-size;
    padding: clamp(12px, 4cqi, 20px);
    box-sizing: border-box;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--scrollbar-thumb-color, rgba(127, 127, 127, 0.4)) transparent;
  }
  .header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }
  .name {
    font-size: clamp(1.1rem, 5.5cqi, 1.6rem);
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .status {
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: clamp(0.7rem, 3.2cqi, 1rem);
    text-align: right;
    flex-shrink: 0;
    max-width: 60%;
  }
  .status.comfortable { color: var(--czc-ok); }
  .status.acceptable { color: var(--czc-warn); }
  .status.uncomfortable { color: var(--czc-bad); }
  .warning { color: var(--secondary-text-color); margin-top: 8px; }

  /* ---------- layout ---------- */
  .body {
    display: grid;
    gap: clamp(8px, 3cqi, 20px);
    align-items: center;
    margin-top: clamp(4px, 2cqi, 12px);
  }
  .layout-stacked { grid-template-columns: 1fr; }
  .layout-stacked .target { width: min(100%, 85cqi, 420px); justify-self: center; }
  .layout-target-left { grid-template-columns: 1.25fr 1fr; }
  .layout-target-right { grid-template-columns: 1fr 1.25fr; }
  .layout-target-right .target { order: 2; }
  @container (max-width: 340px) {
    .layout-target-left, .layout-target-right { grid-template-columns: 1fr; }
    .layout-target-right .target { order: 0; }
  }

  /* ---------- target ---------- */
  .target svg { display: block; width: 100%; height: auto; overflow: visible; }
  .ring { fill: none; stroke-width: 1.2; }
  .ring.outer { stroke: var(--divider-color, rgba(127, 127, 127, 0.35)); }
  .ring.acceptable {
    stroke: color-mix(in srgb, var(--czc-warn) 45%, transparent);
    fill: color-mix(in srgb, var(--czc-warn) 6%, transparent);
  }
  .ring.optimal {
    stroke: color-mix(in srgb, var(--czc-ok) 70%, transparent);
    fill: color-mix(in srgb, var(--czc-ok) 18%, transparent);
  }
  .axis { stroke: var(--divider-color, rgba(127, 127, 127, 0.25)); stroke-width: 0.6; stroke-dasharray: 2 3; }
  .label {
    fill: var(--primary-text-color);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .dot { transition: transform 0.8s ease; }
  .dot.indoor circle {
    fill: var(--primary-text-color);
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5));
  }
  .dot.outdoor circle { fill: none; stroke: var(--czc-out); stroke-width: 2.4; }
  .dot.outdoor circle.core { fill: var(--czc-out); stroke: none; }
  .legend {
    display: flex;
    justify-content: center;
    gap: 14px;
    font-size: clamp(0.7rem, 3cqi, 0.85rem);
    color: var(--secondary-text-color);
  }
  .lg { display: inline-block; width: 0.7em; height: 0.7em; border-radius: 50%; margin-right: 5px; vertical-align: -0.05em; }
  .lg.indoor { background: var(--primary-text-color); }
  .lg.outdoor { border: 2px solid var(--czc-out); box-sizing: border-box; }

  /* ---------- readings ---------- */
  .readings { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; }
  .main { display: flex; justify-content: center; gap: clamp(12px, 7cqi, 40px); flex-wrap: wrap; }
  .reading { cursor: pointer; text-align: center; }
  .value { font-size: clamp(1.8rem, 11cqi, 3.2rem); line-height: 1.1; font-weight: 300; white-space: nowrap; }
  .layout-target-left .value, .layout-target-right .value { font-size: clamp(1.5rem, 8cqi, 2.6rem); }
  .unit { font-size: 0.45em; margin-left: 0.15em; color: var(--secondary-text-color); vertical-align: 0.9em; }
  .extras, .outdoor-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    font-size: clamp(0.75rem, 3.2cqi, 0.95rem);
  }
  .outdoor-row { margin-top: 4px; align-items: center; }
  .outdoor-row .v { cursor: pointer; }
  .k { color: var(--secondary-text-color); }
  .chip {
    padding: 1px 8px;
    border-radius: 10px;
    font-size: 0.85em;
    background: color-mix(in srgb, currentColor 14%, transparent);
  }
  .chip.comfortable { color: var(--czc-ok); }
  .chip.acceptable { color: var(--czc-warn); }
  .chip.uncomfortable { color: var(--czc-bad); }

  /* ---------- rooms ---------- */
  .dot.room-dot circle { filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5)); }
  .dot.room-dot text, .badge { font-size: 9px; font-weight: 700; fill: #111; color: #111; }
  .rooms {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 6px 10px;
    width: 100%;
    font-size: clamp(0.85rem, 3.6cqi, 1.05rem);
  }
  .room { display: contents; }
  .room .v { cursor: pointer; white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }
  .room .u { color: var(--secondary-text-color); font-size: 0.8em; margin-left: 1px; }
  .room-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .room .chip { grid-column: 2 / -1; justify-self: start; margin-top: -4px; }
  .room.outdoor::before {
    content: "";
    grid-column: 1 / -1;
    border-top: 1px solid var(--divider-color);
    margin: 2px 0;
  }
  .outdoor-badge {
    border: 2.5px solid var(--czc-out);
    box-sizing: border-box;
    background: radial-gradient(circle, var(--czc-out) 0 28%, transparent 30%);
  }
  .room-extras {
    grid-column: 2 / -1;
    display: flex;
    flex-wrap: wrap;
    gap: 2px 12px;
    margin-top: -2px;
    font-size: 0.85em;
  }
  .room-name.link { cursor: pointer; }
  .room-name.link:hover { text-decoration: underline; text-underline-offset: 3px; }
  .room.missing > * { opacity: 0.45; }
  .room.missing .chip { opacity: 1; color: var(--secondary-text-color); }
  .trend {
    font-size: 0.75em;
    margin-left: 2px;
    color: var(--secondary-text-color);
    vertical-align: 0.1em;
  }
  .value .trend { font-size: 0.4em; vertical-align: 0.9em; margin-left: 4px; }
  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5em;
    height: 1.5em;
    border-radius: 50%;
    font-size: 0.7em;
  }

  /* ---------- recommendations ---------- */
  .recs {
    list-style: none;
    margin: clamp(8px, 3cqi, 16px) 0 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: center;
  }
  .recs li {
    font-size: clamp(0.75rem, 3.2cqi, 0.9rem);
    padding: 4px 10px;
    border-radius: 14px;
    max-width: 100%;
    box-sizing: border-box;
    text-align: center;
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
  }
  .recs li.ok { background: color-mix(in srgb, var(--czc-ok) 18%, transparent); }
  .recs li.out { background: color-mix(in srgb, var(--czc-out) 16%, transparent); }
  .recs li.warn { background: color-mix(in srgb, var(--czc-bad) 18%, transparent); }

  /* ---------- history ---------- */
  .history { margin-top: clamp(8px, 3cqi, 16px); border-top: 1px solid var(--divider-color); }
  .toggle {
    all: unset;
    box-sizing: border-box;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0 4px;
    cursor: pointer;
    color: var(--primary-text-color);
    font-size: clamp(0.85rem, 3.4cqi, 1rem);
  }
  .graph { --ha-card-box-shadow: none; --ha-card-border-width: 0; --ha-card-background: transparent; margin: 0 -8px; }
`;
