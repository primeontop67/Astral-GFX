import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import OrderForm from "@/components/OrderForm";
import Link from "next/link";
import data from "@/data/siteData.json";
import {Plan,Service} from "@/components/Cards";
export default function Home(){return <div className="space-y-20">
<section className="grid items-center gap-10 py-6 md:grid-cols-[3fr_2fr]"><div><h1 className="text-4xl font-bold leading-tight md:text-6xl">Anything digital, made by Astral GFX.</h1><p className="my-6 max-w-xl text-lg text-slate2">Graphics, websites, Discord bots, Minecraft servers, editing and hosting. If it’s not listed, ask us.</p><div className="flex flex-wrap gap-3"><a href="#order" className="btn">Start an order</a><Link href="/plans" className="ghost">View plans</Link></div></div><div className="orbit" aria-hidden><i/><i/><img src="/logo.png" alt=""/></div></section>
<section><h2 className="mb-6 text-3xl font-bold">What we build</h2><div className="grid3">{data.services.map(s=><Service key={s.title} s={s}/>)}</div></section>
<section><h2 className="mb-6 text-3xl font-bold">Popular plans</h2><div className="grid3">{data.plans.filter(p=>p.featured).map(p=><Plan key={p.name} p={p}/>)}</div><Link href="/plans" className="ghost mt-6">See All Plans</Link></section>
<OrderForm/>
<Reviews/>
<Faq/>
<section className="card"><h2 className="text-2xl font-bold">Free goods for the community</h2><p className="my-3 text-slate2">We share free resources and drops inside our Discord server.</p><a href={data.discord} className="btn" target="_blank" rel="noreferrer">Join Discord Server</a></section></div>}
