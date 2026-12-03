import Link from "next/link";
import Header from "@/components/Header";
import { db } from "@/lib/db";
import { inr } from "@/lib/money";

export const dynamic = "force-dynamic";

const previewSizes = [1000, 5000, 10000, 25000, 50000, 100000];

export default async function Home() {
  const plans = await db.challengePlan.findMany({
    where: { isActive: true },
    orderBy: { accountSizeUsd: "asc" },
  }).catch(() => []);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Header />
      <main>
        <section className="hero wrap">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="hero-content">
            <div className="tag"><span className="live-dot" /> 100% REFUNDABLE TRADING CHALLENGES</div>
            <h1>YOUR SKILL.<br /><em>OUR CAPITAL.</em></h1>
            <p className="lead">Choose your challenge account, follow the trading objectives and show your discipline. Start with an account size that matches your trading goals.</p>
            <div className="actions">
              <a className="btn primary" href="#accounts">EXPLORE ACCOUNTS <span>↗</span></a>
              <a className="btn secondary" href="#how">HOW IT WORKS <span>→</span></a>
            </div>
            <div className="hero-proof">
              <span><i>✓</i> Clear account sizes</span>
              <span><i>✓</i> Transparent challenge details</span>
              <span><i>✓</i> Trader-focused experience</span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-ring ring-one" />
            <div className="art-ring ring-two" />
            <div className="art-core"><span>FP</span></div>
            <div className="art-orbit orbit-top"><i /></div>
            <div className="art-orbit orbit-bottom"><i /></div>
            <div className="art-caption caption-left"><span>01</span> DISCIPLINE</div>
            <div className="art-caption caption-right"><span>02</span> CONSISTENCY</div>
            <div className="art-sweep" />
          </div>
        </section>

        <section className="ticker" aria-label="Fundingpays values">
          <div className="ticker-track">
            {["TRADE WITH DISCIPLINE", "KNOW YOUR OBJECTIVES", "FOCUS ON CONSISTENCY", "YOUR SKILL. OUR CAPITAL.", "TRADE WITH DISCIPLINE", "KNOW YOUR OBJECTIVES", "FOCUS ON CONSISTENCY", "YOUR SKILL. OUR CAPITAL."].map((item, i) => <span key={i}>{item}<b>✳</b></span>)}
          </div>
        </section>

        <section className="section wrap" id="accounts">
          <div className="section-heading">
            <div><p className="eyebrow">FIND YOUR STARTING POINT</p><h2>Choose your <em>challenge account.</em></h2></div>
            <p>Select an account size that matches your trading goals. Review the objectives and rules before you begin.</p>
          </div>
          <div className="account-grid">
            {plans.length ? plans.map((p, i) => (
              <article className={`account-card ${i === 1 ? "featured" : ""}`} key={p.id}>
                {i === 1 && <div className="popular">POPULAR CHOICE</div>}
                <div className="account-label">{p.model} CHALLENGE</div>
                <div className="account-size">${p.accountSizeUsd.toLocaleString("en-US")}</div>
                <div className="account-price">{inr(p.priceInr)} <small>one-time fee</small></div>
                <div className="card-rule" />
                <div className="account-metrics">
                  <div><span>Profit target</span><b>{p.profitTargetPct}%</b></div>
                  <div><span>Daily loss limit</span><b>{p.maxDailyLossPct}%</b></div>
                  <div><span>Max loss</span><b>{p.maxOverallLossPct}%</b></div>
                  <div><span>Min. trading days</span><b>{p.minTradingDays}</b></div>
                </div>
                <Link className="btn card-btn" href={`/register?plan=${p.id}`}>CHOOSE ACCOUNT <span>↗</span></Link>
              </article>
            )) : previewSizes.map((size, i) => (
              <article className={`account-card preview-card ${i === 2 ? "featured" : ""}`} key={size}>
                {i === 2 && <div className="popular">POPULAR CHOICE</div>}
                <div className="account-label">CHALLENGE ACCOUNT</div>
                <div className="account-size">${size.toLocaleString("en-US")}</div>
                <div className="account-price pending-price">Pricing announced soon</div>
                <div className="card-rule" />
                <div className="account-metrics">
                  <div><span>Account type</span><b>Challenge</b></div>
                  <div><span>Trading mode</span><b>To be confirmed</b></div>
                  <div><span>Objectives</span><b>Published soon</b></div>
                  <div><span>Rules</span><b>Before launch</b></div>
                </div>
                <Link className="btn card-btn" href="/register">GET STARTED <span>↗</span></Link>
              </article>
            ))}
          </div>
          {!plans.length && <p className="setup-note">These are account-size previews. Official fees, trading objectives and refund conditions will appear when the Fundingpays team activates the approved plans.</p>}
        </section>

        <section className="section how-section" id="how">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="eyebrow">THE PROCESS</p><h2>How it <em>works.</em></h2></div>
              <p>A clear path from choosing your account to demonstrating consistent trading discipline.</p>
            </div>
            <div className="steps-grid">
              <article className="step-card"><span className="step-no">01</span><div className="step-icon">↗</div><h3>Choose your account</h3><p>Start with an account size that matches your trading goals and review the published challenge objectives.</p><span className="step-line" /></article>
              <article className="step-card"><span className="step-no">02</span><div className="step-icon">⌁</div><h3>Follow the objectives</h3><p>Trade in the designated environment while respecting the challenge rules and risk limits.</p><span className="step-line" /></article>
              <article className="step-card"><span className="step-no">03</span><div className="step-icon">✳</div><h3>Show your discipline</h3><p>Your performance is reviewed against the published objectives, verification checks and account terms.</p><span className="step-line" /></article>
            </div>
          </div>
        </section>

        <section className="section wrap" id="faq">
          <div className="section-heading">
            <div><p className="eyebrow">GOOD TO KNOW</p><h2>Frequently asked <em>questions.</em></h2></div>
            <p>Clear information helps you understand the challenge before you get started.</p>
          </div>
          <div className="faq-grid">
            <details className="faq-item" open><summary>Are challenge accounts live or simulated?<span>＋</span></summary><p>The trading environment will be identified in the official account terms before purchase. Please review those terms for the specific challenge.</p></details>
            <details className="faq-item"><summary>Is passing a challenge or receiving a payout guaranteed?<span>＋</span></summary><p>No. Passing, account progression and any reward are subject to the published objectives, verification and applicable agreement.</p></details>
            <details className="faq-item"><summary>How does the refund policy work?<span>＋</span></summary><p>Refund eligibility, timing, exclusions and process must be set out in the official refund policy. Review the complete terms before purchase.</p></details>
            <details className="faq-item"><summary>When will my trading dashboard be available?<span>＋</span></summary><p>Your dashboard is available after registration. Live trading metrics require a supported and authorized trading-platform integration.</p></details>
          </div>
        </section>

        <section className="closing wrap">
          <div><p className="eyebrow">YOUR NEXT MOVE STARTS HERE</p><h2>Ready to prove <em>your edge?</em></h2><p>Choose your challenge account and take the first step with a clear plan.</p></div>
          <a className="btn primary" href="#accounts">EXPLORE ACCOUNTS <span>↗</span></a>
        </section>
        <div className="notice wrap"><b>Important risk and refund information:</b> Forex and leveraged trading involve substantial risk. Challenge accounts, funding and rewards are subject to the official terms and verification. The “100% Refundable” statement must be backed by a published refund policy that clearly explains eligibility, timing and exclusions. Do not accept customer payments until challenge rules, refund terms, payment processing, legal disclosures and provider integrations are finalized.</div>
      </main>
      <footer className="footer wrap">
        <Link className="footer-brand" href="/">FUNDING<span>PAYS</span></Link>
        <span>© {new Date().getFullYear()} Fundingpays. All rights reserved.</span>
        <div><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/login">Login</Link></div>
      </footer>
    </div>
  );
}
