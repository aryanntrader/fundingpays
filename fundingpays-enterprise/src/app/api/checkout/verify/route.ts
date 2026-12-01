import { NextRequest,NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { db } from "@/lib/db";
export async function POST(req:NextRequest){try{const user=await getSessionUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
const data=z.object({orderId:z.string(),razorpay_order_id:z.string(),razorpay_payment_id:z.string(),razorpay_signature:z.string()}).parse(await req.json());
const order=await db.order.findFirst({where:{id:data.orderId,userId:user.id}});if(!order||order.providerOrderId!==data.razorpay_order_id)return NextResponse.json({error:"Order mismatch."},{status:400});
const expected=crypto.createHmac("sha256",process.env.RAZORPAY_KEY_SECRET||"").update(`${data.razorpay_order_id}|${data.razorpay_payment_id}`).digest("hex");
if(!process.env.RAZORPAY_KEY_SECRET||!crypto.timingSafeEqual(Buffer.from(expected),Buffer.from(data.razorpay_signature)))return NextResponse.json({error:"Payment signature invalid."},{status:400});
await db.$transaction(async tx=>{const fresh=await tx.order.findUnique({where:{id:order.id}});if(fresh?.status==="PAID")return;await tx.order.update({where:{id:order.id},data:{status:"PAID",providerPaymentId:data.razorpay_payment_id,paidAt:new Date()}});await tx.challenge.create({data:{userId:user.id,orderId:order.id,accountSizeUsd:(await tx.challengePlan.findUniqueOrThrow({where:{id:order.planId}})).accountSizeUsd,status:"PENDING"}});if(order.couponCode)await tx.coupon.update({where:{code:order.couponCode},data:{usedCount:{increment:1}}});});
return NextResponse.json({ok:true});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Payment verification failed."},{status:400});}}
