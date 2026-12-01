import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { createSession } from "@/lib/auth";
const schema=z.object({name:z.string().trim().min(2).max(80),email:z.string().email().max(190),password:z.string().min(10).max(100)});
export async function POST(req:NextRequest){try{const data=schema.parse(await req.json());const email=data.email.toLowerCase();if(await db.user.findUnique({where:{email}}))return NextResponse.json({error:"An account with this email already exists."},{status:409});const user=await db.user.create({data:{name:data.name,email,passwordHash:await bcrypt.hash(data.password,12)}});await createSession(user);return NextResponse.json({ok:true});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid request"},{status:400});}}
