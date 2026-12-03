"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";

const ACCOUNTS = [1000, 5000, 10000, 25000, 50000, 100000];
const COUPONS: Record<string, number> = { FUND35: 35, FUND50: 50 };
const money = (value: number) => `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function ChallengeConfigurator({ planIds = {} }: { planIds?: Record<number, string> }) {
  // Start with no account selected. The customer must make the first selection.
  const [selected, setSelected] = useState<number | null>(null);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [refund, setRefund] = useState(false);
  const checkoutRef = useRef<HTMLElement | null>(null);

  function goToCheckout() {
    if (selected === null) return;
    requestAnimationFrame(() => {
      checkoutRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      checkoutRef.current?.focus({ preventScroll: true });
    });
  }

  const base = selected === null ? 0 : selected / 1000 * 15;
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
    if (selected === null) return "/register";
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
            <div className={`account-card account-select ${active ? "is-selected" : ""}`} key={size}>
              {index === 2 && <span className="popular">MOST CHOSEN</span>}
              <button type="button" className="account-choice" onClick={() => setSelected(size)} aria-pressed={active}>
                <span className="account-label">ONE-STEP CHALLENGE</span>
                <span className="account-size">${size.toLocaleString("en-US")}</span>
                <span className="account-price">{money(price)} <small>one-time fee</small></span>
                <span className="card-rule" />
                <span className="account-metrics">
                  <span><small>Profit target</small><b>10%</b></span>
                  <span><small>Daily loss limit</small><b>4%</b></span>
                  <span><small>Max overall loss</small><b>6%</b></span>
                  <span><small>Minimum trading days</small><b>3 days</b></span>
                  <span><small>Evaluation</small><b>One step</b></span>
                  <span><small>Account type</small><b>Simulated</b></span>
                </span>
                <span className="select-indicator">{active ? "✓ SELECTED" : "SELECT ACCOUNT"}</span>
              </button>
              {active && <button className="btn primary card-proceed" type="button" onClick={goToCheckout}>PROCEED <span>↗</span></button>}
            </div>
          );
        })}
      </div>

      {selected !== null && (
        <section className="checkout-panel" id="checkout-panel" ref={checkoutRef} aria-label="Challenge price calculator" tabIndex={-1}>
          <div className="checkout-intro">
            <p className="eyebrow">YOUR SELECTED CHALLENGE</p>
            <h3>${selected.toLocaleString("en-US")} <span>One-Step Challenge</span></h3>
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
      )}
    </div>
  );
}
