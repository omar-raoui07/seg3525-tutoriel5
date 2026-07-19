import React, { useMemo, useState } from "react";
export default function BarChart({ data, yLabel, locale }) {
  const [active,setActive]=useState(null); const width=720,height=340,pad={l:72,r:24,t:24,b:90};
  const max=Math.max(...data.map(d=>d.value),1)*1.12; const fmt=useMemo(()=>new Intl.NumberFormat(locale),[locale]);
  const band=(width-pad.l-pad.r)/Math.max(data.length,1); const barW=Math.min(58,band*.58); const y=v=>pad.t+(max-v)/max*(height-pad.t-pad.b);
  const ticks=[0,1,2,3,4].map(i=>max*i/4);
  return <div className="chart-wrap"><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={yLabel}>
    {ticks.map((v,i)=><g key={i}><line x1={pad.l} x2={width-pad.r} y1={y(v)} y2={y(v)} className="grid"/><text x={pad.l-12} y={y(v)+4} textAnchor="end" className="axis-text">{fmt.format(Math.round(v))}</text></g>)}
    <line x1={pad.l} x2={pad.l} y1={pad.t} y2={height-pad.b} className="axis"/><line x1={pad.l} x2={width-pad.r} y1={height-pad.b} y2={height-pad.b} className="axis"/>
    {data.map((d,i)=>{const bx=pad.l+i*band+(band-barW)/2, by=y(d.value), bh=height-pad.b-by;return <g key={d.id} tabIndex="0" onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)} aria-label={`${d.label}: ${fmt.format(d.value)}`}>
      <rect x={bx} y={by} width={barW} height={bh} rx="5" className={active===i?'bar active':'bar'}/><text x={bx+barW/2} y={height-pad.b+18} textAnchor="middle" className="axis-text"><tspan x={bx+barW/2}>{d.short}</tspan></text>
      {active===i&&<g><rect x={Math.max(4,Math.min(bx-35,width-150))} y={Math.max(by-48,5)} width="145" height="36" rx="8" className="tooltip-bg"/><text x={Math.max(76,Math.min(bx+barW/2,width-78))} y={Math.max(by-25,29)} textAnchor="middle" className="tooltip-text">{fmt.format(d.value)}</text></g>}
    </g>})}
    <text transform={`translate(18 ${(pad.t+height-pad.b)/2}) rotate(-90)`} textAnchor="middle" className="axis-label">{yLabel}</text>
  </svg></div>;
}
