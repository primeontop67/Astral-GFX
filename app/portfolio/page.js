import data from "@/data/siteData.json";
export default function P(){return <><h1 className="mb-4 text-4xl font-bold">Portfolio</h1><p className="mb-6 text-slate2">See our samples on our Discord server.</p><a className="btn" href={data.discord} target="_blank" rel="noreferrer">View samples on Discord</a></>}
