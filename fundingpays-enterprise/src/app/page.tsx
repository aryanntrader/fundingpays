import Link from "next/link";
import Header from "@/components/Header";
import { db } from "@/lib/db";
import { inr } from "@/lib/money";

export const dynamic = "force-dynamic";

const previewSizes = [5000, 10000, 25000, 50000, 100000];

export default async function Home() {
  const plans = await db.challengePlan.findMany({
    where: { isActive: true },
    orderBy: { accountSizeUsd: "asc" },
  }).catch(() => []);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Header />
      <main>
        <section className="hero wrap">
          <div className="hero-grid" aria-hidden="true">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-glow" />
          </div>
          <div className="hero-content">
            <div className="tag"><span className="live-dot" /> 100% REFUNDABLE TRADING CHALLENGES</div>
            <p className="eyebrow">A smarter way to prove your trading discipline</p>
            <h1>YOUR SKILL.<br /><em>OUR CAPITAL.</em></h1>
            <p className="lead">Choose your challenge account, follow the trading objectives and show your discipline. Start with an account size that matches your trading goals.</p>
            <div className="actions">
              <a className="btn primary" href="#accounts">EXPLORE ACCOUNTS <span>↗</span></a>
              <a className="btn secondary" href="#how">HOW IT WORKS <span>→</span></a>
            </div>
            <div className="hero-proof">
              <span><i>✓</i> Clear trading objectives</span>
              <span><i>✓</i> Transparent challenge rules</span>
              <span><i>✓</i> Dedicated trader dashboard</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract premium trading dashboard illustration">
            <div className="visual-top"><span className="visual-mark">FP</span><span>MARKET OVERVIEW</span><span className="market-live">● LIVE UI</span></div>
            <div className="visual-balance"><span>TRADING PERFORMANCE</span><strong>Stay <em>consistent.</em></strong><small>Discipline is your edge.</small></div>
            <div className="chart-wrap">
              <div className="chart-labels"><span>PERFORMANCE</span><span className="chart-positive">+ CONTROL</span></div>
              <svg className="chart" viewBox="0 0 440 170" role="img" aria-label="Decorative rising performance line">
                <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b8ff62" stopOpacity=".28"/><stop offset="1" stopColor="#b8ff62" stopOpacity="0"/></linearGradient></defs>
                <path d="M0 140 C28 128 30 110 58 118 S95 130 116 95 S154 108 176 86 S210 96 236 65 S273 83 298 53 S330 69 354 38 S390 53 440 10 L440 170 L0 170Z" fill="url(#chartFill)"/>
                <path d="M0 140 C28 128 30 110 58 118 S95 130 116 95 S154 108 176 86 S210 96 236 65 S273 83 298 53 S330 69 354 38 S390 53 440 10" fill="none" stroke="#b8ff62" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="440" cy="10" r="5" fill="#b8ff62"/><circle cx="440" cy="10" r="10" fill="#b8ff62" opacity=".18"/>
              </svg>
              <div className="chart-axis"><span>PLAN</span><span>EXECUTE</span><span>REVIEW</span><span>IMPROVE</span></div>
            </div>
            <div className="visual-stats"><div><span>YOUR EDGE</span><b>Discipline</b></div><div><span>YOUR FOCUS</span><b>Consistency</b></div></div>
            <div className="visual-orbit">FP</div>
          </div>
          <div className="hero-bottom-line"><span>BUILT AROUND DISCIPLINE</span><span>01 — 03</span></div>
        </section>

        <section className="ticker" aria-label="Platform values"><div className="ticker-track">
          {["TRADE WITH DISCIPLINE", "KNOW YOUR OBJECTIVES", "FOCUS ON CONSISTENCY", "YOUR SKILL. OUR CAPITAL.", "TRADE WITH DISCIPLINE", "KNOW YOUR OBJECTIVES", "FOCUS ON CONSISTENCY", "YOUR SKILL. OUR CAPITAL."].map((item, i) => <span key={i}>{item}<b>✳</b></span>)}
        </div></section>

        <section className="section wrap" id="accounts">
          <div className="section-heading"><div><p className="eyebrow">FIND YOUR STARTING POINT</p><h2>Choose your <em>challenge account.</em></h2></div><p>Select an account size that fits your trading goals. Review the objectives and rules before you begin.</p></div>
          <div className="account-grid">
            {plans.length ? plans.map((p, i) => <article className={`account-card ${i === 1 ? "featured" : ""}`} key={p.id}>
              {i === 1 && <div className="popular">POPULAR CHOICE</div>}
              <div className="account-label">{p.model} CHALLENGE</div><div className="account-size">${p.accountSizeUsd.toLocaleString("en-US")}</div>
              <div className="account-price">{inr(p.priceInr)} <small>one-time fee</small></div>
              <div className="card-rule" />
              <div className="account-metrics"><div><span>Profit target</span><b>{p.profitTargetPct}%</b></div><div><span>Daily loss limit</span><b>{p.maxDailyLossPct}%</b></div><div><span>Max loss</span><b>{p.maxOverallLossPct}%</b></div><div><span>Min. trading days</span><b>{p.minTradingDays}</b></div></div>
              <Link className="btn card-btn" href={`/register?plan=${p.id}`}>CHOOSE ACCOUNT <span>↗</span></Link>
            </article>) : previewSizes.map((size, i) => <article className={`account-card preview-card ${i === 2 ? "featured" : ""}`} key={size}>
              {i === 2 && <div className="popular">POPULAR CHOICE</div>}
              <div className="account-label">CHALLENGE ACCOUNT</div><div className="account-size">${size.toLocaleString("en-US")}</div>
              <div className="account-price pending-price">Pricing announced soon</div>
              <div className="card-rule" />
              <div className="account-metrics"><div><span>Account type</span><b>Challenge</b></div><div><span>Trading mode</span><b>To be confirmed</b></div><div><span>Objectives</span><b>Published soon</b></div><div><span>Rules</span><b>Before launch</b></div></div>
              <Link className="btn card-btn" href="/register">GET STARTED <span>↗</span></Link>
            </article>)}
          </div>
          {!plans.length && <p className="setup-note">Account sizes are preview examples. Official fees, objectives and refund eligibility will appear here after they are approved and activated by the Fundingpays team.</p>}
        </section>

        <section className="section how-section" id="how"><div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">THE PROCESS</p><h2>How it <em>works.</em></h2></div><p>A straightforward journey. Understand the rules, trade with discipline and let your performance speak.</p></div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-no">01</span><div className="step-icon">↗</div><h3>Choose your account</h3><p>Select an account size that matches your trading goals and review the challenge objectives.</p><span className="step-line"/></article>
            <article className="step-card"><span className="step-no">02</span><div className="step-icon">⌁</div><h3>Follow the objectives</h3><p>Trade in the designated environment while respecting the published risk rules and limits.</p><span className="step-line"/></article>
            <article className="step-card"><span className="step-no">03</span><div className="step-icon">✳</div><h3>Show your discipline</h3><p>Your results are reviewed against the challenge terms, verification checks and eligibility criteria.</p><span className="step-line"/></article>
          </div>
        </div></section>

        <section className="section wrap" id="faq"><div className="section-heading"><div><p className="eyebrow">GOOD TO KNOW</p><h2>Frequently asked <em>questions.</em></h2></div><p>Clarity matters. Read the key information before joining a challenge.</p></div>
          <div className="faq-grid">
            <details className="faq-item" open><summary>Are challenge accounts live or simulated?<span>＋</span></summary><p>Challenge accounts may use a simulated trading environment. The exact environment will be stated in the official account terms before purchase.</p></details>
            <details className="faq-item"><summary>Is passing or receiving a payout guaranteed?<span>＋</span></summary><p>No. Challenge completion, account progression and any reward are subject to the published objectives, verification and applicable agreement.</p></details>
            <details className="faq-item"><summary>How does the refund policy work?<span>＋</span></summary><p>Refund eligibility, timing, exclusions and process must be defined in the official refund policy. Please review those terms before making a purchase.</p></details>
            <details className="faq-item"><summary>When will I see my trading metrics?<span>＋</span></summary><p>Trading metrics will be shown after a supported MT5 provider or authorized integration is configured and verified.</p></details>
          </div>
        </section>

        <section className="closing wrap"><div><p className="eyebrow">YOUR NEXT MOVE STARTS HERE</p><h2>Ready to prove <em>your edge?</em></h2><p>Choose your challenge account and take the first step with a clear plan.</p></div><a className="btn primary" href="#accounts">EXPLORE ACCOUNTS <span>↗</span></a></section>
        <div className="notice wrap"><b>Risk & refund notice:</b> Trading forex and leveraged products involves substantial risk. Challenge accounts may be simulated. No funding, profits or payouts are guaranteed. The “100% Refundable” headline must be supported by a published, legally reviewed refund policy that clearly explains eligibility, timing and exclusions. Do not accept customer payments until the actual refund terms, challenge rules, payment flow, legal disclosures and provider integrations are ready.</div>
      </main>
      <footer className="footer wrap"><Link className="footer-brand" href="/">FUNDING<span>PAYS</span></Link><span>© {new Date().getFullYear()} Fundingpays. All rights reserved.</span><div><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/login">Login</Link></div></footer>
    </div>
  );
}
