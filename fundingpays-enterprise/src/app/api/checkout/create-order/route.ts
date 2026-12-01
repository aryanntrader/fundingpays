import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { razorpayClient } from "@/lib/razorpay";
export async function POST(req:NextRequest){try{const user=await getSessionUser();if(!user)return NextResponse.json({error:"Please log in first."},{status:401});
const {planId,couponCode}=z.object({planId:z.string(),couponCode:z.string().optional()}).parse(await req.json());
const plan=await db.challengePlan.findFirst({where:{id:planId,isActive:true}});if(!plan)return NextResponse.json({error:"Challenge not found."},{status:404});
let discount=0;let coupon=null;if(couponCode){coupon=await db.coupon.findUnique({where:{code:couponCode.trim().toUpperCase()}});if(!coupon||!coupon.isActive||(coupon.expiresAt&&coupon.expiresAt<new Date())||(coupon.maxUses!==null&&coupon.usedCount>=coupon.maxUses))return NextResponse.json({error:"Coupon is invalid or expired."},{status:400});discount=Math.floor(plan.priceInr*coupon.discountPct/100);}
const amount=plan.priceInr-discount;if(amount<1)return NextResponse.json({error:"Invalid amount."},{status:400});
const order=await db.order.create({data:{userId:user.id,planId:plan.id,amountInr:amount,discountInr:discount,couponCode:coupon?.code,status:"PENDING"}});
const rp=razorpayClient();const rpOrder=await rp.orders.create({amount:amount*100,currency:"INR",receipt:order.id,notes:{fundingpaysOrderId:order.id,userId:user.id}});
await db.order.update({where:{id:order.id},data:{providerOrderId:rpOrder.id}});
return NextResponse.json({orderId:order.id,razorpayOrderId:rpOrder.id,amount:amount*100,currency:"INR",keyId:process.env.RAZORPAY_KEY_ID});
}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Unable to create checkout."},{status:400});}}
