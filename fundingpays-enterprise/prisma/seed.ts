import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const db=new PrismaClient();
async function main(){
  const plans=[
    {name:"Starter One-Step",accountSizeUsd:5000,priceInr:4999,model:"One-Step",profitTargetPct:10,maxDailyLossPct:4,maxOverallLossPct:6,minTradingDays:3},
    {name:"Growth One-Step",accountSizeUsd:10000,priceInr:8999,model:"One-Step",profitTargetPct:10,maxDailyLossPct:4,maxOverallLossPct:6,minTradingDays:3},
    {name:"Pro One-Step",accountSizeUsd:25000,priceInr:18999,model:"One-Step",profitTargetPct:10,maxDailyLossPct:4,maxOverallLossPct:6,minTradingDays:3},
    {name:"Elite One-Step",accountSizeUsd:50000,priceInr:34999,model:"One-Step",profitTargetPct:10,maxDailyLossPct:4,maxOverallLossPct:6,minTradingDays:3},
    {name:"Prime One-Step",accountSizeUsd:100000,priceInr:64999,model:"One-Step",profitTargetPct:10,maxDailyLossPct:4,maxOverallLossPct:6,minTradingDays:3}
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
