import { NextRequest,NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { db } from "@/lib/db";
/**
 * Provider webhook receiver. Configure the provider to sign the raw JSON body with
 * MT5_WEBHOOK_SECRET. Adapt field mapping to the licensed provider's documented schema.
 */
export async function POST(req:NextRequest){const raw=await req.text();const signature=req.headers.get("x-fundingpays-signature")||"";const secret=process.env.MT5_WEBHOOK_SECRET||"";
if(!secret)return NextResponse.json({error:"MT5 webhook secret is not configured."},{status:503});
const expected=crypto.createHmac("sha256",secret).update(raw).digest("hex");
if(signature.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(signature),Buffer.from(expected)))return NextResponse.json({error:"Invalid signature."},{status:401});
try{const d=z.object({challengeId:z.string(),balanceUsd:z.number(),equityUsd:z.number(),profitPct:z.number(),dailyDrawdownPct:z.number(),overallDrawdownPct:z.number(),tradingDays:z.number().int(),login:z.string().optional(),server:z.string().optional()}).parse(JSON.parse(raw));
await db.challenge.update({where:{id:d.challengeId},data:{currentBalanceUsd:d.balanceUsd,equityUsd:d.equityUsd,profitPct:d.profitPct,dailyDrawdownPct:d.dailyDrawdownPct,overallDrawdownPct:d.overallDrawdownPct,tradingDays:d.tradingDays,mt5Login:d.login,mt5Server:d.server,lastSyncedAt:new Date()}});
return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"Invalid event or challenge."},{status:400});}}
