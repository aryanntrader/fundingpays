"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
export default function Register() {
 const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");const f=new FormData(e.currentTarget);
 const r=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:f.get("name"),email:f.get("email"),password:f.get("password")})});
 const j=await r.json();setBusy(false);if(!r.ok){setError(j.error||"Registration failed");return;}location.href="/dashboard";}
 return <div className="wrap"><div style={{maxWidth:460,margin:"70px auto"}} className="panel"><Link className="brand" href="/">FUNDING<span style={{color:"var(--green)"}}>PAYS</span></Link><h1 style={{fontSize:34,letterSpacing:-1}}>Create account</h1><p className="muted">Join Fundingpays trader workspace.</p><form onSubmit={submit}><label className="label">Full name</label><input className="field" name="name" required minLength={2}/><label className="label">Email</label><input className="field" name="email" type="email" required/><label className="label">Password</label><input className="field" name="password" type="password" minLength={10} required/><p className="muted">Use at least 10 characters. Never reuse a trading account password.</p>{error&&<p className="error">{error}</p>}<button className="btn primary full" disabled={busy}>{busy?"CREATING...":"CREATE ACCOUNT"}</button></form><p className="muted">Already registered? <Link href="/login">Log in</Link></p></div></div>;
}
