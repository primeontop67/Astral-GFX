import "./globals.css";
import {Space_Grotesk,Inter} from "next/font/google";
import {Header,Footer} from "@/components/Chrome";
const head=Space_Grotesk({subsets:["latin"],variable:"--head"});
const body=Inter({subsets:["latin"],variable:"--body"});
export const metadata={title:"ASTRAL GFX",description:"Engineered to Stand Apart."};
export default function Layout({children}){return <html lang="en" className={`${head.variable} ${body.variable}`}><body><Header/><main className="mx-auto max-w-6xl px-4 py-12">{children}</main><Footer/></body></html>}
