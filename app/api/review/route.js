export const dynamic="force-dynamic";
const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL;
const token=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN;
async function redis(...cmd){
const r=await fetch(url,{method:"POST",headers:{Authorization:`Bearer ${token}`},body:JSON.stringify(cmd),cache:"no-store"});
if(!r.ok)throw new Error("redis");
return (await r.json()).result}
const fail=(error,status)=>Response.json({error},{status});
export async function GET(){
if(!url||!token)return Response.json([]);
try{return Response.json((await redis("LRANGE","reviews",0,29)).map(x=>JSON.parse(x)))}catch{return Response.json([])}}
export async function POST(req){
if(!url||!token)return fail("Reviews aren’t set up yet.",503);
const b=await req.json().catch(()=>null)||{};
if(b.website)return fail("Couldn’t post that review.",400);
const name=String(b.name||"").trim().slice(0,40),review=String(b.review||"").trim().slice(0,300);
if(!name||!review)return fail("Add your name and review.",400);
try{
const ip=(req.headers.get("x-forwarded-for")||"unknown").split(",")[0];
if(!await redis("SET",`wait:${ip}`,1,"EX",60,"NX"))return fail("Wait a minute before sending another review.",429);
const item={name,review};
await redis("LPUSH","reviews",JSON.stringify(item));
return Response.json(item)}catch{return fail("Couldn’t send. Try again later.",502)}}
