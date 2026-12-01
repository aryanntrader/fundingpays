import Link from "next/link";
export default function Header() {
  return <header className="header"><Link className="brand" href="/">FUNDING<span>PAYS</span></Link>
    <nav><a href="/#challenges">Challenges</a><a href="/#how">How it works</a><a href="/#faq">FAQ</a><Link href="/login">Login</Link><Link className="navbtn" href="/register">GET STARTED ↗</Link></nav>
  </header>;
}
