import data from "@/data/siteData.json";
import Filter from "@/components/Filter";
export default function P(){return <><h1 className="mb-8 text-4xl font-bold">Plans</h1><Filter items={data.plans} kind="plan"/></>}
