import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const db=new PrismaClient();
async function main(){
  const plans=[
    {name:"Starter 2-Step",accountSizeUsd:5000,priceInr:4999,model:"2-Step",profitTargetPct:8,maxDailyLossPct:5,maxOverallLossPct:10,minTradingDays:5},
    {name:"Growth 2-Step",accountSizeUsd:10000,priceInr:8999,model:"2-Step",profitTargetPct:8,maxDailyLossPct:5,maxOverallLossPct:10,minTradingDays:5},
    {name:"Pro 2-Step",accountSizeUsd:25000,priceInr:18999,model:"2-Step",profitTargetPct:8,maxDailyLossPct:5,maxOverallLossPct:10,minTradingDays:5},
    {name:"Elite 2-Step",accountSizeUsd:50000,priceInr:34999,model:"2-Step",profitTargetPct:8,maxDailyLossPct:5,maxOverallLossPct:10,minTradingDays:5},
    {name:"Prime 2-Step",accountSizeUsd:100000,priceInr:64999,model:"2-Step",profitTargetPct:8,maxDailyLossPct:5,maxOverallLossPct:10,minTradingDays:5}
  ];
  for(const p of plans) await db.challengePlan.upsert({where:{id:"seed-"+p.accountSizeUsd},update:{...p,isActive:false},create:{id:"seed-"+p.accountSizeUsd,...p,isActive:false}});
  const adminEmail=process.env.ADMIN_EMAIL;
  const adminPassword=process.env.ADMIN_PASSWORD;
  if(adminEmail&&adminPassword){
    const passwordHash=await bcrypt.hash(adminPassword,12);
    await db.user.upsert({where:{email:adminEmail.toLowerCase()},update:{role:"ADMIN",passwordHash},create:{name:"Fundingpays Admin",email:adminEmail.toLowerCase(),passwordHash,role:"ADMIN"}});
  }
}
main().finally(()=>db.$disconnect());
