"use client";

import Link from "next/link";
import { useState } from "react";

function FundingpaysMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 52 52" role="img" aria-label="Fundingpays crown logo">
      <defs><linearGradient id="fp-crown-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9ffad"/><stop offset="1" stopColor="#72c94a"/></linearGradient></defs>
      <path d="M7 17 17 25 25.8 9 35 25 45 17 41 39H11L7 17Z" fill="url(#fp-crown-gradient)" stroke="#39884b" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M12 43H40" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="7" cy="15" r="3" fill="#9be36e"/><circle cx="26" cy="7" r="3" fill="#9be36e"/><circle cx="45" cy="15" r="3" fill="#9be36e"/>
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
