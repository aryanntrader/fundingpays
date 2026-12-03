import Link from "next/link";
import Header from "@/components/Header";
import ChallengeConfigurator from "@/components/ChallengeConfigurator";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const plans = await db.challengePlan.findMany({
    where: { isActive: true },
    select: { id: true, accountSizeUsd: true },
    orderBy: { accountSizeUsd: "asc" },
  }).catch(() => []);

  const planIds = Object.fromEntries(plans.map((plan) => [plan.accountSizeUsd, plan.id]));

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Header />
      <main>
        <section className="hero wrap">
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
              <span><i>✓</i> Transparent challenge objectives</span>
              <span><i>✓</i> Trader-focused experience</span>
            </div>
          </div>
          <div className="floating-cash" aria-hidden="true">
            <span className="cash-stack cash-stack-one"><b>$</b><i>100 USD</i></span>
            <span className="cash-stack cash-stack-two"><b>$</b><i>100 USD</i></span>
            <span className="cash-stack cash-stack-three"><b>$</b><i>100 USD</i></span>
            <span className="cash-stack cash-stack-four"><b>$</b><i>100 USD</i></span>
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
            <p>Pick your capital size, apply a coupon and see your full price breakdown instantly.</p>
          </div>
          <ChallengeConfigurator planIds={planIds} />
        </section>

        <section className="section how-section" id="how">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="eyebrow">THE PROCESS</p><h2>How it <em>works.</em></h2></div>
              <p>A single-step evaluation with one clear profit target and transparent risk limits.</p>
            </div>
            <div className="steps-grid">
              <article className="step-card"><span className="step-no">01</span><div className="step-icon">↗</div><h3>Choose your account</h3><p>Select your preferred simulated account size and review the One-Step objectives, limits and terms before purchase.</p><span className="step-line" /></article>
              <article className="step-card"><span className="step-no">02</span><div className="step-icon">⌁</div><h3>Complete the One-Step challenge</h3><p>Reach the 10% profit target while respecting the 4% daily loss limit and 6% maximum overall loss.</p><span className="step-line" /></article>
              <article className="step-card"><span className="step-no">03</span><div className="step-icon">✳</div><h3>Pass the review</h3><p>After meeting the objectives, your results go through verification under the published Fundingpays rules.</p><span className="step-line" /></article>
              <article className="step-card"><span className="step-no">04</span><div className="step-icon">♛</div><h3>Get your real money trading account</h3><p>After passing the review, receive your account allocation under the applicable Fundingpays agreement.</p><span className="step-line" /></article>
              <article className="step-card"><span className="step-no">05</span><div className="step-icon">$</div><h3>Stay disciplined and receive payouts</h3><p>Follow the trading rules, manage risk carefully and request payouts according to the published payout schedule.</p><span className="step-line" /></article>
            </div>
          </div>
        </section>

        <section className="section wrap" id="faq">
          <div className="section-heading">
            <div><p className="eyebrow">GOOD TO KNOW</p><h2>Frequently asked <em>questions.</em></h2></div>
            <p>Review the important details before selecting a challenge.</p>
          </div>
          <div className="faq-grid">
            <details className="faq-item" open><summary>How does the One-Step challenge work?<span>＋</span></summary><p>The One-Step evaluation has one 10% profit target, a 4% daily loss limit, a 6% maximum overall loss and at least 3 trading days. These are proposed Fundingpays rules and must be finalized in the official terms before sales begin.</p></details>
            <details className="faq-item"><summary>Are these live trading accounts?<span>＋</span></summary><p>Challenge accounts are simulated evaluation accounts. Any later account allocation and reward arrangement must be described in the official Fundingpays terms.</p></details>
            <details className="faq-item"><summary>How do the coupon codes work?<span>＋</span></summary><p>FUND35 displays a 35% discount and FUND50 displays a 50% discount in the price calculator. Coupon validation and redemption must be connected to the secure checkout service before launch.</p></details>
            <details className="faq-item"><summary>What does Refund If Unsuccessful mean?<span>＋</span></summary><p>If offered, this option must be governed by a published refund policy explaining eligibility, evidence, claim deadlines, exclusions and processing time. The checkbox preview alone does not issue a refund.</p></details>
          </div>
        </section>

        <section className="closing wrap">
          <div><p className="eyebrow">YOUR NEXT MOVE STARTS HERE</p><h2>Ready to prove <em>your edge?</em></h2><p>Choose your challenge account and take the first step with a clear plan.</p></div>
          <a className="btn primary" href="#accounts">EXPLORE ACCOUNTS <span>↗</span></a>
        </section>
        <div className="notice wrap"><b>Important:</b> Fundingpays is an independent brand and is not affiliated with FundingPips. The One-Step objectives shown here are proposed Fundingpays rules and must be confirmed in Fundingpays’ own official rules before sale. Forex and leveraged trading involve substantial risk. The refund option, taxes, coupon redemption and payments are currently front-end previews until implemented and verified in the secure backend.</div>
      </main>
      <footer className="footer wrap">
        <Link className="footer-brand" href="/">FUNDING<span>PAYS</span></Link>
        <span>© {new Date().getFullYear()} Fundingpays. All rights reserved.</span>
        <div><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/login">Login</Link></div>
      </footer>
    </div>
  );
}
