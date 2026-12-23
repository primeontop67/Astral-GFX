import Link from "next/link";
import data from "@/data/siteData.json";
import {Plan,Service} from "@/components/Cards";
export default function Home(){return <div className="space-y-20">
<section className="py-10"><p className="mb-4 text-lav">✦ Digital Development & Creative Studio</p><h1 className="max-w-3xl text-5xl font-bold md:text-7xl">ASTRAL GFX — Engineered to Stand Apart.</h1><p className="my-6 max-w-xl text-slate2">Minecraft servers, websites, Discord bots, graphics and VPS hosting.</p><div className="flex flex-wrap gap-3"><Link href="/plans" className="btn">View Plans</Link><a href={data.discord} className="ghost" target="_blank" rel="noreferrer">Join Discord Server</a></div></section>
<section><h2 className="mb-6 text-3xl font-bold">What we build</h2><div className="grid3">{data.services.slice(0,3).map(s=><Service key={s.title} s={s}/>)}</div><Link href="/services" className="ghost mt-6">All services</Link></section>
<section><h2 className="mb-6 text-3xl font-bold">Popular plans</h2><div className="grid3">{data.plans.filter(p=>p.featured).map(p=><Plan key={p.name} p={p}/>)}</div><Link href="/plans" className="ghost mt-6">See All Plans</Link></section>
<section className="card"><h2 className="text-2xl font-bold">Free goods for the community</h2><p className="my-3 text-slate2">We share free resources and drops inside our Discord server.</p><a href={data.discord} className="btn" target="_blank" rel="noreferrer">Join Discord Server</a></section></div>}
