"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const ACCOUNTS = [1000, 5000, 10000, 25000, 50000, 100000];
const COUPONS: Record<string, number> = { FUND35: 35, FUND50: 50 };

const money = (value: number) => `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function ChallengeConfigurator({ planIds = {} }: { planIds?: Record<number, string> }) {
  const [selected, setSelected] = useState(1000);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [refund, setRefund] = useState(false);

  const base = selected / 1000 * 15;
  const discountPct = COUPONS[coupon] || 0;
  const discount = base * discountPct / 100;
  const taxable = base - discount;
  const tax = taxable * 0.10;
  const total = taxable + tax;

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (COUPONS[code]) {
      setCoupon(code);
      setCouponMessage(`${COUPONS[code]}% discount applied successfully.`);
    } else {
      setCoupon("");
      setCouponMessage(code ? "Invalid coupon. Try FUND35 or FUND50." : "Enter a coupon code first.");
    }
  }

  const registerHref = useMemo(() => {
    const params = new URLSearchParams({ accountSize: String(selected), coupon, refundIfUnsuccessful: String(refund) });
    if (planIds[selected]) params.set("plan", planIds[selected]);
    return `/register?${params.toString()}`;
  }, [selected, coupon, refund, planIds]);

  return (
    <div className="challenge-builder">
      <div className="account-grid">
        {ACCOUNTS.map((size, index) => {
          const active = selected === size;
          const price = size / 1000 * 15;
          return (
            <button
              type="button"
              key={size}
              className={`account-card account-select ${active ? "is-selected" : ""}`}
              onClick={() => setSelected(size)}
              aria-pressed={active}
            >
              {index === 2 && <span className="popular">MOST CHOSEN</span>}
              <span className="account-label">2-STEP STANDARD CHALLENGE</span>
              <span className="account-size">${size.toLocaleString("en-US")}</span>
              <span className="account-price">{money(price)} <small>one-time fee</small></span>
              <span className="card-rule" />
              <span className="account-metrics">
                <span><small>Phase 1 target</small><b>8%</b></span>
                <span><small>Phase 2 target</small><b>5%</b></span>
                <span><small>Daily loss limit</small><b>5%</b></span>
                <span><small>Max overall loss</small><b>10%</b></span>
                <span><small>Minimum trading days</small><b>3 / phase</b></span>
                <span><small>Evaluation</small><b>2 phases</b></span>
              </span>
              <span className="select-indicator">{active ? "✓ SELECTED" : "SELECT ACCOUNT"}</span>
            </button>
          );
        })}
      </div>

      <section className="checkout-panel" aria-label="Challenge price calculator">
        <div className="checkout-intro">
          <p className="eyebrow">YOUR SELECTED CHALLENGE</p>
          <h3>${selected.toLocaleString("en-US")} <span>2-Step Standard</span></h3>
          <p>Choose a coupon and review your total before continuing.</p>
          <label className="refund-option">
            <input type="checkbox" checked={refund} onChange={(event) => setRefund(event.target.checked)} />
            <span className="refund-copy">
              <strong>Refund If Unsuccessful</strong>
              <small>Opt in to the refund protection option. Eligibility and claim conditions must be confirmed in the published Fundingpays refund policy before purchase.</small>
            </span>
          </label>
        </div>
        <div className="checkout-calculation">
          <label className="coupon-label" htmlFor="fundingpays-coupon">Coupon code</label>
          <div className="coupon-entry">
            <input id="fundingpays-coupon" value={couponInput} onChange={(event) => setCouponInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); applyCoupon(); } }} placeholder="Enter FUND35 or FUND50" />
            <button type="button" onClick={applyCoupon}>APPLY</button>
          </div>
          <p className={`coupon-message ${coupon ? "success" : ""}`} aria-live="polite">{couponMessage || "Use FUND35 for 35% off or FUND50 for 50% off."}</p>
          <div className="price-row"><span>Challenge fee</span><b>{money(base)}</b></div>
          {discount > 0 && <div className="price-row discount-row"><span>Coupon discount ({discountPct}%)</span><b>−{money(discount)}</b></div>}
          <div className="price-row"><span>Tax (10%)</span><b>{money(tax)}</b></div>
          <div className="price-row total-row"><span>Total</span><b>{money(total)}</b></div>
          <Link className="btn primary checkout-continue" href={registerHref}>CONTINUE TO CREATE ACCOUNT <span>↗</span></Link>
          <p className="checkout-footnote">Displayed prices are in USD. This calculator is a front-end preview; live payment, tax collection, coupon validation and refund processing must be enabled on the secure server before accepting orders.</p>
        </div>
      </section>
    </div>
  );
}
