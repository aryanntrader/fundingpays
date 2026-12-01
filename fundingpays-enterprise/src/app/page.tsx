import Link from "next/link";
import Header from "@/components/Header";
import { db } from "@/lib/db";
import { inr } from "@/lib/money";

export const dynamic = "force-dynamic";
export default async function Home() {
  const plans = await db.challengePlan.findMany({ where: { isActive: true }, orderBy: { accountSizeUsd: "asc" } }).catch(() => []);
  return <div className="wrap"><Header/><main>
    <section className="hero"><div className="tag">● Proprietary trading challenges</div>
      <h1>YOUR SKILL.<br/><em>YOUR NEXT LEVEL.</em></h1>
      <p className="lead">Trade with discipline. Choose a challenge that matches your strategy, understand the rules, and track your progress in one transparent workspace.</p>
      <div className="actions"><a className="btn primary" href="#challenges">EXPLORE CHALLENGES →</a><Link className="btn secondary" href="/register">CREATE ACCOUNT</Link></div>
      <p className="muted" style={{marginTop:28}}>Transparent objectives · Clear risk parameters · Dedicated trader workspace</p>
    </section>
    <section className="section" id="challenges"><div className="section-head"><h2>Choose your challenge</h2><p>Published prices and objectives are configurable by the Fundingpays administrator.</p></div>
      <div className="grid">{plans.length ? plans.map(p=><article className="card" key={p.id}><div className="size">{p.model} challenge</div><div className="capital">${p.accountSizeUsd.toLocaleString("en-US")}</div><div className="price">{inr(p.priceInr)} <small style={{fontSize:11,color:"#a7b6aa"}}>one-time fee</small></div><div className="rule"/><div className="features"><div>Profit target: {p.profitTargetPct}%</div><div>Max daily loss: {p.maxDailyLossPct}%</div><div>Max overall loss: {p.maxOverallLossPct}%</div><div>Minimum trading days: {p.minTradingDays}</div></div><Link className="btn primary full" href={`/register?plan=${p.id}`}>SELECT CHALLENGE</Link></article>) :
      <article className="card"><h3>Challenges are being configured</h3><p className="muted">The administrator must configure official account sizes, fees and challenge rules before sales begin.</p></article>}</div>
    </section>
    <section className="section" id="how"><div className="section-head"><h2>How it works</h2><p>A clear process from registration to challenge review.</p></div><div className="grid">
      {["Create your account and choose a challenge","Review the objectives and trade on the supported platform","Track your metrics and request a review when eligible"].map((s,i)=><div className="card" key={s}><span className="pill">STEP 0{i+1}</span><h3>{s}</h3><p className="muted">All progression is subject to the published rules, verification and review.</p></div>)}
    </div></section>
    <section className="section" id="faq"><div className="section-head"><h2>Important information</h2><p>Read the rules and risk disclosures before purchasing.</p></div><div className="grid">
      <div className="card"><h3>Are accounts live?</h3><p className="muted">The platform must clearly disclose whether trading is simulated or live. Do not assume that a challenge balance is withdrawable capital.</p></div>
      <div className="card"><h3>Are rewards guaranteed?</h3><p className="muted">No. Challenge completion, account progression and rewards are subject to eligibility, verification and the applicable agreement.</p></div>
      <div className="card"><h3>How are metrics updated?</h3><p className="muted">Trading metrics will be displayed only after a supported MT5 provider or authorized integration is configured and verified.</p></div>
    </div></section>
    <div className="notice"><b>Risk disclosure:</b> Trading forex and leveraged products involves substantial risk and may not be suitable for everyone. Challenge accounts may be simulated. Nothing on this website guarantees funding, profits or payouts. Publish your legal entity, jurisdiction-specific disclosures, complete challenge rules, refund terms, privacy policy and customer support details before accepting payments.</div>
  </main><footer className="footer">© {new Date().getFullYear()} Fundingpays. All rights reserved. · <Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link></footer></div>;
}
