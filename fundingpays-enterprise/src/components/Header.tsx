import Link from "next/link";
export default function Header() {
  return <header className="header wrap">
    <Link className="brand" href="/" aria-label="Fundingpays home"><span className="brand-icon">F</span><span>FUNDING<em>PAYS</em></span></Link>
    <nav><a href="/#accounts">Accounts</a><a href="/#how">How it works</a><a href="/#faq">FAQ</a><Link href="/login">Login</Link><Link className="navbtn" href="/register">GET STARTED <span>↗</span></Link></nav>
  </header>;
}
