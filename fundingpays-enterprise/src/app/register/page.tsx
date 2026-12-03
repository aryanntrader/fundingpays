"use client";
import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";

export default function Register() {
 const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 const [accountSize,setAccountSize]=useState("1000");
 const [coupon,setCoupon]=useState("");
 const [refund,setRefund]=useState(false);
 useEffect(() => {
   const params = new URLSearchParams(window.location.search);
   if (params.get("accountSize")) setAccountSize(params.get("accountSize") || "1000");
   setCoupon(params.get("coupon") || "");
   setRefund(params.get("refundIfUnsuccessful") === "true");
 }, []);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");const f=new FormData(e.currentTarget);
 const r=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:f.get("name"),email:f.get("email"),password:f.get("password")})});
 const j=await r.json();setBusy(false);if(!r.ok){setError(j.error||"Registration failed");return;}location.href="/dashboard";}
 const price = Number(accountSize) / 1000 * 15;
 return <div className="register-page">
   <div className="register-glow" aria-hidden="true"/>
   <div className="register-wrap">
     <div className="register-card">
       <Link className="brand register-brand" href="/"><span className="register-logo" aria-label="Fundingpays crown logo"><svg viewBox="0 0 52 52" role="img" aria-hidden="true"><path d="M7 17 17 25 25.8 9 35 25 45 17 41 39H11L7 17Z" fill="#173d25" stroke="#9be36e" strokeWidth="2" strokeLinejoin="round"/><path d="M12 43H40" stroke="#173d25" strokeWidth="3" strokeLinecap="round"/><circle cx="7" cy="15" r="3" fill="#9be36e"/><circle cx="26" cy="7" r="3" fill="#9be36e"/><circle cx="45" cy="15" r="3" fill="#9be36e"/></svg></span><span>FUNDING<em>PAYS</em></span></Link>
       <p className="eyebrow">TRADER ACCESS</p>
       <h1 className="register-title">Create your account</h1>
       <p className="register-subtitle">Set up your Fundingpays profile to continue with your selected challenge.</p>
       <div className="register-selection">
         <div><small>SELECTED ACCOUNT</small><strong>${Number(accountSize).toLocaleString("en-US")} USD</strong></div>
         <div><small>CHALLENGE FEE</small><strong>${price.toFixed(2)} USD</strong></div>
         {coupon && <div><small>COUPON</small><strong>{coupon}</strong></div>}
         {refund && <div><small>REFUND OPTION</small><strong>Selected</strong></div>}
       </div>
       <form className="register-form" onSubmit={submit}>
         <div className="register-field"><label htmlFor="register-name">01 / Full name</label><input id="register-name" className="field" name="name" placeholder="Your full name" required minLength={2}/></div>
         <div className="register-field"><label htmlFor="register-email">02 / Email address</label><input id="register-email" className="field" name="email" type="email" placeholder="you@example.com" required/></div>
         <div className="register-field"><label htmlFor="register-password">03 / Password</label><input id="register-password" className="field" name="password" type="password" placeholder="At least 10 characters" minLength={10} required/></div>
         <p className="register-hint">Use at least 10 characters. Never reuse a trading account password.</p>
         {error&&<p className="error">{error}</p>}
         <button className="btn primary full register-submit" disabled={busy}>{busy?"CREATING...":"CREATE ACCOUNT →"}</button>
       </form>
       <p className="register-login">Already registered? <Link href="/login">Log in</Link></p>
       <p className="register-disclaimer">Registration does not charge your card or activate a trading account. Secure checkout and the selected challenge will follow once enabled.</p>
     </div>
   </div>
 </div>;
}
