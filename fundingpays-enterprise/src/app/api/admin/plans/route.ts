import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
const schema=z.object({name:z.string().min(2),accountSizeUsd:z.number().int().positive(),priceInr:z.number().int().positive(),model:z.string(),profitTargetPct:z.number().positive(),maxDailyLossPct:z.number().positive(),maxOverallLossPct:z.number().positive(),minTradingDays:z.number().int().min(0)});
export async function GET(){try{await requireAdmin();return NextResponse.json(await db.challengePlan.findMany({orderBy:{createdAt:"desc"}}));}catch{return NextResponse.json({error:"Forbidden"},{status:403});}}
export async function POST(req:NextRequest){try{await requireAdmin();const data=schema.parse(await req.json());const plan=await db.challengePlan.create({data});return NextResponse.json(plan,{status:201});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid request"},{status:400});}}
