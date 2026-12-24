import Link from "next/link";
import data from "@/data/siteData.json";
const LOGO=true;
const links=[["/","Home"],["/services","Services"],["/plans","Plans"],["/portfolio","Portfolio"],["/about","About & Owners"]];
const Brand=()=>(<Link href="/" className="flex items-center gap-2 font-head font-bold">
{LOGO?<img src="/logo.png" alt="" className="h-9 w-9"/>:<svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden><ellipse cx="20" cy="20" rx="18" ry="8" fill="none" stroke="#8B5CF6" strokeWidth="1.5" transform="rotate(-30 20 20)"/><text x="20" y="25" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">AG</text></svg>}ASTRAL GFX</Link>);
const Nav=()=>links.map(([h,t])=><Link key={h} href={h} className="text-slate2 hover:text-white">{t}</Link>);
const Join=()=><a className="btn shadow-[0_0_20px_-4px_#8B5CF6]" href={data.discord} target="_blank" rel="noreferrer">Join Discord</a>;
export function Header(){return <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 p-4"><Brand/><nav className="order-3 flex w-full flex-wrap gap-4 text-sm md:order-none md:w-auto"><Nav/></nav><Join/></div></header>}
export function Footer(){return <footer className="mt-20 border-t border-line"><div className="mx-auto flex max-w-6xl flex-col gap-4 p-6"><Brand/><p className="text-slate2">Engineered to Stand Apart.</p><nav className="flex flex-wrap gap-4 text-sm"><Nav/></nav><div><Join/></div><p className="text-sm text-slate2">© {new Date().getFullYear()} Astral GFX</p></div></footer>}
