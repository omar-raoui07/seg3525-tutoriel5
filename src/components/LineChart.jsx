import React, { useMemo, useState } from "react";

export default function LineChart({ data, xLabel, yLabel, locale }) {
  const [active, setActive] = useState(null);
  const width = 720, height = 320, pad = { l: 72, r: 24, t: 24, b: 52 };
  const values = data.map(d => d.value);
  const min = Math.min(...values) * 0.94, max = Math.max(...values) * 1.04;
  const x = i => pad.l + i * ((width-pad.l-pad.r)/(Math.max(data.length-1,1)));
  const y = v => pad.t + (max-v)/(max-min) * (height-pad.t-pad.b);
  const path = data.map((d,i)=>`${i?'L':'M'} ${x(i)} ${y(d.value)}`).join(' ');
  const fmt = useMemo(()=>new Intl.NumberFormat(locale),[locale]);
  const ticks = [0,1,2,3,4].map(i=>min+(max-min)*i/4);
  return <div className="chart-wrap">
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${yLabel} ${xLabel}`}>
      {ticks.map((v,i)=><g key={i}><line x1={pad.l} x2={width-pad.r} y1={y(v)} y2={y(v)} className="grid"/><text x={pad.l-12} y={y(v)+4} textAnchor="end" className="axis-text">{fmt.format(Math.round(v))}</text></g>)}
      <line x1={pad.l} x2={pad.l} y1={pad.t} y2={height-pad.b} className="axis"/><line x1={pad.l} x2={width-pad.r} y1={height-pad.b} y2={height-pad.b} className="axis"/>
      <path d={path} className="line-path"/>
      {data.map((d,i)=><g key={d.year} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} tabIndex="0" aria-label={`${d.year}: ${fmt.format(d.value)}`}>
        <circle cx={x(i)} cy={y(d.value)} r={active===i?7:5} className="point"/><text x={x(i)} y={height-pad.b+26} textAnchor="middle" className="axis-text">{d.year}</text>
        {active===i && <g><rect x={Math.min(x(i)-72,width-160)} y={Math.max(y(d.value)-56,8)} width="144" height="38" rx="8" className="tooltip-bg"/><text x={Math.min(x(i),width-88)} y={Math.max(y(d.value)-32,32)} textAnchor="middle" className="tooltip-text">{fmt.format(d.value)}</text></g>}
      </g>)}
      <text x={(pad.l+width-pad.r)/2} y={height-8} textAnchor="middle" className="axis-label">{xLabel}</text>
      <text transform={`translate(18 ${(pad.t+height-pad.b)/2}) rotate(-90)`} textAnchor="middle" className="axis-label">{yLabel}</text>
    </svg>
  </div>;
}
