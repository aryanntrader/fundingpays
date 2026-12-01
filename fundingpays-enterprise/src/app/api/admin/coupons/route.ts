import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
export async function POST(req:NextRequest){try{await requireAdmin();const d=z.object({code:z.string().min(3).max(30),discountPct:z.number().int().min(1).max(80),maxUses:z.number().int().positive().optional()}).parse(await req.json());return NextResponse.json(await db.coupon.create({data:{...d,code:d.code.toUpperCase()}}),{status:201});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid request"},{status:400});}}
