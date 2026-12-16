export const styles = `
.cc-review{display:flex;flex-direction:column;gap:9px;padding:10px 12px;height:100%;overflow:auto;font-size:12px;color:var(--foreground);font-variant-numeric:tabular-nums}
.cc-review .row{display:flex;gap:6px;align-items:center;min-width:0}
.cc-review .fill{flex:1;min-width:0}
.cc-review .muted{color:var(--muted-foreground)}
.cc-review button{cursor:pointer}
.cc-review button:disabled{opacity:.45;cursor:default}
.cc-review .tab{padding:4px 6px;border-radius:5px;white-space:nowrap}
.cc-review .tab:hover,.cc-review .tab[data-on=true]{background:var(--muted)}
.cc-review .tab[data-on=true]{font-weight:600}
.cc-review .list{min-height:114px;overflow:auto;flex:1}
.cc-review .entry{padding:8px 6px;border-bottom:1px solid var(--divider)}
.cc-review .entry[data-on=true]{border-radius:6px;background:color-mix(in srgb,var(--foreground) 5%,transparent);border-bottom-color:transparent}
.cc-review .entry .text{white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;line-height:1.6}
.cc-review .entry .clock{font-size:11px;color:var(--primary);min-width:58px;text-align:left}
.cc-review .entry .clock:disabled{color:var(--muted-foreground);opacity:1}
.cc-review .entry input{accent-color:var(--primary)}
.cc-review .entry .actions{margin:6px 0 0 17px;flex-wrap:wrap;gap:2px}
.cc-review .warning{color:var(--primary)}
.cc-review .empty{display:flex;flex-direction:column;gap:9px;align-items:center;justify-content:center;height:100%;text-align:center}
.cc-review .bottom{border-top:1px solid var(--divider);padding-top:8px}
.cc-review .bar{height:2px;background:var(--divider)}
.cc-review .bar div{background:var(--primary);height:100%}
.cc-review .excerpt{overflow:auto;max-height:96px;white-space:pre-wrap;overflow-wrap:anywhere}
`;
