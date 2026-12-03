"use client";

import Link from "next/link";
import { useState } from "react";

function FundingpaysMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 48 48" role="img" aria-label="Fundingpays logo">
      <defs><linearGradient id="fp-mark-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d5ff9a"/><stop offset="1" stopColor="#8edb43"/></linearGradient></defs>
      <path d="M24 2.8 43 10v13.2c0 11.2-7.4 18.4-19 22C12.4 41.6 5 34.4 5 23.2V10L24 2.8Z" fill="url(#fp-mark-gradient)"/>
      <path d="M13 31V16h9.5c4.4 0 7.1 2.2 7.1 6s-2.7 6-7.1 6h-4v3H13Zm5.5-7.5h4c1.1 0 1.7-.5 1.7-1.5s-.6-1.5-1.7-1.5h-4v3Z" fill="#09130b"/>
      <path d="m29 31 5.5-15H40l-6 15h-5Z" fill="#09130b"/>
      <path d="m29 35 5-4" stroke="#09130b" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  );
}

export default function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    setTheme(nextTheme);
  }
  return (
    <header className="header wrap">
      <Link className="brand" href="/" aria-label="Fundingpays home">
        <FundingpaysMark />
        <span>FUNDING<em>PAYS</em></span>
      </Link>
      <div className="header-actions"><nav><a href="/#accounts">Accounts</a><a href="/#how">How it works</a><a href="/#faq">FAQ</a><Link href="/login">Login</Link><Link className="navbtn" href="/register">GET STARTED <span>↗</span></Link></nav><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}><span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span><small>{theme === "light" ? "DARK" : "LIGHT"}</small></button></div>
    </header>
  );
}
