"use client";

import Image from "next/image";
import { useState } from "react";
import { Barcode, ScanLine, Activity, Factory, Wifi, BatteryFull } from "lucide-react";
import s from "./mobile.module.css";

const apps = [
  { title: "Barcode Generator", icon: Barcode, color: "#3643b8", description: "Choose a retail product and adjust its quantity to see a priced label with a Code 39 product barcode.", demo: Labels },
  { title: "Mobile Stock Audit", icon: ScanLine, color: "#006554", description: "Simulate scanning items in a warehouse aisle. Compare the physical count with expected stock and spot discrepancies.", demo: Audit },
  { title: "Fitness Tracker", icon: Activity, color: "#a43b14", description: "Log a walk, ride or run and watch your daily activity ring fill up as you add minutes.", demo: Fitness },
  { title: "Barcode Manufacturing Tracker", icon: Factory, color: "#563298", description: "Follow a mattress from bonding through quality control and packing. Each simulated barcode scan records the next production stage.", demo: Production }
];

const products = [
  {name:"Cotton linen", code:"42108", price:320, unit:"m"},
  {name:"Denim fabric", code:"53109", price:480, unit:"m"},
  {name:"Canvas tote", code:"62110", price:250, unit:"pcs"}
];

// Code 39 narrow/wide element masks for digits 0–9 and the start/stop symbol.
function ProductCode({code}:{code:string}) {
  const masks = [0x034,0x121,0x061,0x160,0x031,0x130,0x070,0x025,0x124,0x064];
  let x = 12;
  const bars = Array.from("*"+code+"*").flatMap(char => {
    const mask = char === "*" ? 0x094 : masks[Number(char)];
    return Array.from({length:10},(_,i)=>{
      const width = i < 9 && (mask & (256 >> i)) ? 3 : 1;
      const left = x;
      x += width;
      return i%2 ? null : <rect key={left} x={left} width={width} height="24" />;
    });
  });
  return <div className={s.code}><svg aria-hidden="true" viewBox={"0 0 "+(x+12)+" 24"}>{bars}</svg>{code}</div>;
}

function Labels(){
  const [index,setIndex]=useState(0);
  const [qty,setQty]=useState(1);
  const p=products[index];
  const step=p.unit==="m" ? 0.5 : 1;
  return <>
    <label>Product<select value={index} onChange={e=>{setIndex(Number(e.target.value));setQty(1)}}>
      {products.map((item,i)=><option key={item.code} value={i}>{item.name}</option>)}
    </select></label>
    <div className={s.row}><button aria-label="Decrease quantity" disabled={qty<=step} onClick={()=>setQty(qty-step)}>−</button>{qty} {p.unit}<button aria-label="Increase quantity" onClick={()=>setQty(qty+step)}>+</button></div>
    <div className={s.ticket} aria-live="polite">{p.name} · ₹{p.price}/{p.unit}<strong>₹{qty*p.price}</strong><ProductCode code={p.code}/></div>
  </>;
}

function Audit(){
  const [counts,setCounts]=useState([9,5,8]);
  const targets=[12,5,7];
  return <>Aisle 04 · Count / Expected
    {products.map((item,i)=><div className={s.row} key={item.code}>
      <span>{item.name}<small>{counts[i]} / {targets[i]} · {counts[i]===targets[i]?"Matched":counts[i]>targets[i]?"Over":"Short"}</small></span>
      <button onClick={()=>setCounts(old=>old.map((n,j)=>i===j?n+1:n))}>Scan +1</button>
    </div>)}
    <output>{counts.filter((n,i)=>n!==targets[i]).length} items with discrepancies</output>
  </>;
}

function Fitness(){
  const [minutes,setMinutes]=useState(15);
  return <>
    <div className={s.ring} style={{background:"conic-gradient(var(--ink) "+Math.min(100,minutes/60*100)+"%, #eadfd9 0)"}}>
      <output><strong>{minutes}</strong>of 60 min</output>
    </div>
    {["Walk","Ride","Run"].map((name,i)=><button key={name} onClick={()=>setMinutes(m=>m+10+i*5)}>{name} · +{10+i*5} min</button>)}
  </>;
}

function Production(){
  const [stage,setStage]=useState(1);
  const steps=["Bonding","Stitching","Quality control","Packing"];
  return <>Queen mattress · Line 02<ProductCode code="78102"/>
    <ol>{steps.map((name,i)=><li key={name}>{name}<b>{i<stage?"✓ Done":i===stage?"Next":"Pending"}</b></li>)}</ol>
    <button disabled={stage===steps.length} onClick={()=>setStage(stage+1)}>{stage===steps.length?"Ready to dispatch":"Scan · "+steps[stage]}</button>
  </>;
}

export default function MobileApps(){
  const [interactive,setInteractive]=useState(false);
  const [selected,setSelected]=useState(0);
  const [reset,setReset]=useState(0);
  const {title,color,demo:Demo}=apps[selected];
  const image = "/visuals/apps/" + ["barcode-generator","stock-audit","fitness","production-tracker"][selected] + ".webp";
  return <section id="mobile-apps" aria-label="Mobile apps" className={s.apps} style={{"--ink":color} as React.CSSProperties}>
    <div className={s.menu}>
      <small>04 INTERACTIVE DEMOS</small>
      <h2>Mobile apps</h2>
      <p>Choose an app to see its screen design or try a demo with sample data.</p>
      {apps.map(({title:name,icon:Icon,description},i)=><button key={name} aria-pressed={selected===i} onClick={()=>{setSelected(i);setInteractive(false)}}>
        <Icon size={24} aria-hidden="true"/><span>{name}{selected===i&&<small>{description}</small>}</span>
      </button>)}
    </div>
    <div className={s.stage}>
      <div className={s.switcher} role="group" aria-label="Preview mode">
        <button aria-pressed={!interactive} onClick={()=>setInteractive(false)}>App design</button>
        <button aria-pressed={interactive} onClick={()=>setInteractive(true)}>Try demo</button>
      </div>
      {!interactive ? <a href={image} target="_blank" rel="noopener noreferrer" className={s.preview} aria-label={"Open full-size " + title + " concept in a new tab"}>
        <Image key={image} src={image} alt={title+" mobile interface concept"} width={900} height={1800} unoptimized />
      </a> : <div className={s.phone}>
        <div className={s.status}>9:41 <Wifi size={15}/><BatteryFull size={18}/></div>
        <h3>{title}</h3>
        <div className={s.screen} key={reset}><Demo/></div>
        <button className={s.reset} onClick={()=>setReset(n=>n+1)}>Reset demo</button>
      </div>}
      {!interactive && <a className={s.zoom} href={image} target="_blank" rel="noopener noreferrer">View full size ↗</a>}
    </div>
  </section>;
}
