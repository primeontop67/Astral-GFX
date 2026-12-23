"use client";
import {useState} from "react";
export default function CopyId({id}){const [m,set]=useState("Copy Discord ID");
return <button className="ghost" onClick={()=>navigator.clipboard.writeText(id).then(()=>set("Copied"),()=>set(id))}>{m}</button>}
