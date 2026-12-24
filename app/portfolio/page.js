import fs from "fs";
import path from "path";
import data from "@/data/siteData.json";
export default function P(){
const dir=path.join(process.cwd(),"public","portfolio");
const files=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>/\.png$/i.test(f)).sort():[];
return <><h1 className="mb-6 text-4xl font-bold">Portfolio</h1>
{files.length?<div className="grid3">{files.map(f=>{const title=f.replace(/\.png$/i,"").replace(/[-_]+/g," ");const src=`/portfolio/${encodeURIComponent(f)}`;
return <figure key={f} className="card"><a href={src} target="_blank" rel="noreferrer"><img src={src} alt={title} loading="lazy" className="aspect-[3/2] w-full rounded-xl object-contain"/></a><figcaption className="mt-3">{title}</figcaption></figure>})}</div>
:<p className="mb-6 text-slate2">See our samples on our Discord server.</p>}
<a className="btn mt-8" href={data.discord} target="_blank" rel="noreferrer">More samples on Discord</a></>}
