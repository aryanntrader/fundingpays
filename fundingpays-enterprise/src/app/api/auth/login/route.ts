import { NextRequest,NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession } from "@/lib/auth";
export async function POST(req:NextRequest){try{const {email,password}=z.object({email:z.string().email(),password:z.string().min(1)}).parse(await req.json());const user=await db.user.findUnique({where:{email:email.toLowerCase()}});if(!user||!user.isActive||!(await bcrypt.compare(password,user.passwordHash)))return NextResponse.json({error:"Invalid email or password."},{status:401});await createSession(user);return NextResponse.json({ok:true,role:user.role});}catch{return NextResponse.json({error:"Invalid request."},{status:400});}}
