import data from "@/data/siteData.json";
import Filter from "@/components/Filter";
export default function P(){return <><h1 className="mb-8 text-4xl font-bold">Portfolio</h1><Filter items={data.portfolio} kind="work"/></>}
