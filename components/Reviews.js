"use client";
import {useState,useEffect} from "react";
export default function Reviews(){
const [list,setList]=useState([]);
const [status,setStatus]=useState("");
const [busy,setBusy]=useState(false);
useEffect(()=>{fetch("/api/review").then(r=>r.json()).then(setList).catch(()=>{})},[]);
async function send(e){
e.preventDefault();const form=e.target;setBusy(true);
try{const r=await fetch("/api/review",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(form)))});
const d=await r.json();
if(r.ok){setList(l=>[d,...l]);form.reset();setStatus("Thanks! Your review is live.")}else setStatus(d.error)}
catch{setStatus("Couldn’t send. Try again later.")}
setBusy(false)}
const cards=copy=>list.map((r,i)=><figure key={copy+i} aria-hidden={copy==="b"||undefined} className="card w-64 shrink-0 break-words"><blockquote>{r.review}</blockquote><figcaption className="mt-3 text-gold">{r.name}</figcaption></figure>);
return <section className="space-y-4"><h2 className="text-3xl font-bold">Reviews</h2>
{list.length>2?<div className="marquee"><div style={{animationDuration:`${list.length*6}s`}}>{cards("a")}{cards("b")}</div></div>
:list.length?<div className="flex flex-wrap gap-4">{cards("a")}</div>:<p className="text-slate2">No reviews yet. Be the first.</p>}
<form onSubmit={send} className="card space-y-4">
<label className="block">Name<input name="name" required maxLength="40" className="field mt-1"/></label>
<label className="block">Review<textarea name="review" required maxLength="300" rows="3" className="field mt-1"/></label>
<input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hidden"/>
<button className="btn" disabled={busy}>{busy?"Sending…":"Post review"}</button>
<p role="status" className="text-gold">{status}</p></form></section>}
