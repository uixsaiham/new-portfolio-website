// Shared pieces for the concept screens. Each project file exports { meta, css, screens, flow }.
export const tick = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>`;
export const bang = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M10 4v7M10 15.6v.1"/></svg>`;
export const arrow = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`;
export const BASE = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font-family:var(--font),sans-serif;font-size:16px;line-height:1.35;-webkit-font-smoothing:antialiased;overflow:hidden}
.phone{width:390px;height:790px;padding:12px 22px 34px;display:flex;flex-direction:column}
.desk{width:1200px;height:750px;display:flex;flex-direction:column}
.tab{width:615px;height:885px;padding:30px 34px;display:flex;flex-direction:column}
.row{display:flex;justify-content:space-between;align-items:center;gap:12px}
.gap{display:flex;align-items:center;gap:8px}
.push{margin-top:auto}
h1{font-size:31px;line-height:1.08;letter-spacing:-.025em;font-weight:700}
h2{font-size:19px;line-height:1.2;letter-spacing:-.01em;font-weight:700}
b,strong{font-weight:700}
.mut{color:var(--mut)}.sm{font-size:14px}.brand{font-weight:700}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;height:56px;border-radius:var(--r);background:var(--c);color:var(--onc);font-weight:700;font-size:17px;padding:0 22px;white-space:nowrap}
.btn.alt{background:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.btn.s{height:44px;font-size:15px;padding:0 18px}
.card{background:var(--card,#fff);border-radius:var(--r);padding:16px}
.ok{color:#17663f}.bad{color:var(--acc)}
.dot{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;flex:none;background:#17663f;color:#fff}
.dot.no{background:var(--acc)}.dot.off{background:none;box-shadow:inset 0 0 0 2px var(--line);color:transparent}
`;
