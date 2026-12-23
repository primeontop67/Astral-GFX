"use client";
import {useState} from "react";
import {Plan} from "./Cards";
export default function Filter({items,kind}){
const [c,set]=useState("All");
const cats=["All",...new Set(items.map(i=>i.category))];
const shown=items.filter(i=>c==="All"||i.category===c);
return <><div className="mb-6 flex flex-wrap gap-2">{cats.map(x=><button key={x} onClick={()=>set(x)} aria-pressed={c===x} className={c===x?"btn":"ghost"}>{x}</button>)}</div><div className="grid3">{shown.map(i=>kind==="plan"?<Plan key={i.name} p={i}/>:<figure key={i.title} className="card"><img src={i.image} alt={i.title} className="aspect-[3/2] w-full rounded-lg object-cover"/><figcaption className="mt-3">{i.title}</figcaption></figure>)}</div></>}
