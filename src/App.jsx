import React, { useMemo, useState } from "react";
import { universities, enrollmentData, provinces } from "./data/universitiesData";
import { t } from "./translations";
import LineChart from "./components/LineChart";
import BarChart from "./components/BarChart";

const categoryKeys=["total","domestic","international"];
export default function App(){
  const [lang,setLang]=useState("fr"), [university,setUniversity]=useState("uottawa"), [lineCategory,setLineCategory]=useState("total"), [barCategory,setBarCategory]=useState("total"), [year,setYear]=useState(2024), [province,setProvince]=useState("ALL");
  const L=t[lang], locale=lang==="fr"?"fr-CA":"en-CA", fmt=useMemo(()=>new Intl.NumberFormat(locale),[locale]);
  const lineData=enrollmentData.filter(d=>d.university===university).map(d=>({year:d.year,value:d[lineCategory]}));
  const filteredUniversities=universities.filter(u=>province==="ALL"||u.province===province);
  const barData=filteredUniversities.map(u=>{const d=enrollmentData.find(x=>x.university===u.id&&x.year===Number(year));return {id:u.id,label:u.name[lang],short:u.id==="ualberta"?"UAlberta":u.id==="dalhousie"?"Dal":u.id==="uottawa"?"uOttawa":u.id==="carleton"?"Carleton":u.id==="mcgill"?"McGill":"UBC",value:d?.[barCategory]||0};});
  const data2024=enrollmentData.filter(d=>d.year===2024), total2024=data2024.reduce((a,d)=>a+d.total,0), total2019=enrollmentData.filter(d=>d.year===2019).reduce((a,d)=>a+d.total,0), int2024=data2024.reduce((a,d)=>a+d.international,0), growth=(total2024/total2019-1)*100;
  return <>
    <header className="hero"><div className="shell hero-inner"><div><p className="eyebrow">{L.eyebrow}</p><h1>{L.title}</h1><p className="subtitle">{L.subtitle}</p></div><div className="language-control" role="group" aria-label={L.language}><span>{L.language}</span><button className={lang==="fr"?"selected":""} onClick={()=>setLang("fr")} aria-pressed={lang==="fr"}>FR</button><button className={lang==="en"?"selected":""} onClick={()=>setLang("en")} aria-pressed={lang==="en"}>EN</button></div></div></header>
    <main id="main-content" className="shell">
      <section aria-labelledby="overview"><div className="section-heading"><p className="eyebrow dark">{L.overview}</p><h2 id="overview">{L.overview}</h2></div><div className="kpi-grid">
        <article className="kpi"><span>{L.total2024}</span><strong>{fmt.format(total2024)}</strong><small>6 {L.universities.toLowerCase()}</small></article>
        <article className="kpi"><span>{L.growth}</span><strong>+{growth.toFixed(1)}%</strong><small>2019–2024</small></article>
        <article className="kpi"><span>{L.internationalShare}</span><strong>{(int2024/total2024*100).toFixed(1)}%</strong><small>2024</small></article>
        <article className="kpi"><span>{L.universities}</span><strong>{universities.length}</strong><small>5 provinces</small></article>
      </div></section>
      <section className="panel" aria-labelledby="evolution"><div className="panel-head"><div><h2 id="evolution">{L.evolution}</h2><p>{L.evolutionText}</p></div><div className="filters"><label>{L.university}<select value={university} onChange={e=>setUniversity(e.target.value)}>{universities.map(u=><option key={u.id} value={u.id}>{u.name[lang]}</option>)}</select></label><label>{L.category}<select value={lineCategory} onChange={e=>setLineCategory(e.target.value)}>{categoryKeys.map(k=><option key={k} value={k}>{L[k]}</option>)}</select></label></div></div><LineChart data={lineData} xLabel={L.year} yLabel={L.enrollment} locale={locale}/></section>
      <section className="panel" aria-labelledby="comparison"><div className="panel-head"><div><h2 id="comparison">{L.comparison}</h2><p>{L.comparisonText}</p></div><div className="filters"><label>{L.year}<select value={year} onChange={e=>setYear(e.target.value)}>{[2019,2020,2021,2022,2023,2024].map(y=><option key={y}>{y}</option>)}</select></label><label>{L.province}<select value={province} onChange={e=>setProvince(e.target.value)}>{Object.entries(provinces).map(([k,v])=><option key={k} value={k}>{v[lang]}</option>)}</select></label><label>{L.category}<select value={barCategory} onChange={e=>setBarCategory(e.target.value)}>{categoryKeys.map(k=><option key={k} value={k}>{L[k]}</option>)}</select></label></div></div>{barData.length?<BarChart data={barData} yLabel={L.enrollment} locale={locale}/>:<p className="empty">{L.noData}</p>}</section>
      <aside className="source"><h2>{L.source}</h2><p>{L.sourceText}</p></aside>
    </main><footer>{L.footer}</footer>
  </>;
}
