import data from "@/data/siteData.json";
import {Service} from "@/components/Cards";
export default function P(){return <><h1 className="mb-8 text-4xl font-bold">Services</h1><div className="grid3">{data.services.map(s=><Service key={s.title} s={s} order/>)}</div></>}
