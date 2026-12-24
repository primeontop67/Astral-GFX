import "./globals.css";
import {Unbounded,Manrope} from "next/font/google";
import {Header,Footer} from "@/components/Chrome";
const head=Unbounded({subsets:["latin"],variable:"--head"});
const body=Manrope({subsets:["latin"],variable:"--body"});
export const metadata={title:"ASTRAL GFX",description:"Engineered to Stand Apart."};
export default function Layout({children}){return <html lang="en" className={`${head.variable} ${body.variable}`}><body><Header/><main className="mx-auto max-w-6xl px-4 py-12">{children}</main><Footer/></body></html>}
