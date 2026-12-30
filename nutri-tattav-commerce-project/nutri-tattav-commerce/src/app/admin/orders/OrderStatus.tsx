 "use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
const statuses=["pending","confirmed","packed","shipped","delivered","cancelled"];
export default function OrderStatus({id,status}:{id:string;status:string}){const [value,setValue]=useState(status),[busy,setBusy]=useState(false);
 async function update(next:string){setValue(next);setBusy(true);const s=createClient();const {error}=await s.from("orders").update({status:next}).eq("id",id);setBusy(false);if(error){setValue(status);alert("Could not update order status.");}}
 return <select className="field" style={{minWidth:125,padding:7}} value={value} disabled={busy} onChange={e=>update(e.target.value)}>{statuses.map(x=><option key={x}>{x}</option>)}</select>;
}
