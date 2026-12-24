"use client";
import {useState} from "react";
import data from "@/data/siteData.json";
export default function OrderForm(){
const options=[...data.services.map(s=>s.title),"Something else"];
const [what,setWhat]=useState(options[0]);
const [details,setDetails]=useState("");
const [status,setStatus]=useState("");
const message=`Order for Astral GFX\nService: ${what}\nDetails: ${details}`;
const copy=()=>navigator.clipboard.writeText(message).then(
()=>setStatus("Order copied. Paste it in a ticket on our Discord."),
()=>setStatus("Couldn’t copy. Please type your order in our Discord."));
return <section id="order" className="card scroll-mt-24 space-y-4"><h2 className="text-2xl font-bold">Tell us what you need</h2>
<label className="block">Service<select className="field mt-1" value={what} onChange={e=>setWhat(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></label>
<label className="block">Details<textarea className="field mt-1" rows="4" value={details} onChange={e=>setDetails(e.target.value)} placeholder="What should we make, and by when?"/></label>
<div className="flex flex-wrap gap-3"><button className="btn" onClick={copy}>Copy order</button><a className="ghost" href={data.discord} target="_blank" rel="noreferrer">Open Discord</a></div>
<p role="status" className="text-gold">{status}</p></section>}
