import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
const schema=z.object({
 items:z.array(z.object({productId:z.string().uuid(),quantity:z.number().int().min(1).max(20)})).min(1).max(30),
 customer:z.object({fullName:z.string().trim().min(2).max(100),phone:z.string().regex(/^[6-9][0-9]{9}$/),email:z.union([z.string().email().max(200),z.literal("")]).optional(),addressLine:z.string().trim().min(8).max(250),city:z.string().trim().min(2).max(80),state:z.string().trim().min(2).max(80),pincode:z.string().regex(/^[1-9][0-9]{5}$/)}),
 paymentMethod:z.literal("COD")
});
export async function POST(request:Request){
 try{
  const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Please check your delivery details and cart."},{status:400});
  const supabase=await createClient();
  const {data,error}=await supabase.rpc("place_cod_order",{p_items:parsed.data.items,p_customer:parsed.data.customer});
  if(error){console.error("place_cod_order failed",error.message);return NextResponse.json({error:error.message.includes("INSUFFICIENT_STOCK")?"One or more products are out of stock. Please update your cart.":"Unable to place order right now. Please try again."},{status:400});}
  return NextResponse.json({order:{orderNumber:data.order_number,totalPaise:data.total_paise}},{status:201});
 }catch(e){console.error(e);return NextResponse.json({error:"Invalid request."},{status:400});}
}
