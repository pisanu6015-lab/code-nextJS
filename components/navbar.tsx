import Link from "next/link";

export default function Navbar() {
  return (
    <header className="siteHeader">
      <nav className="navbar">
        <ul className="navList">
          <li><Link className="navLink" href="/">หน้าแรก</Link></li>
          <li><Link className="navLink" href="/course">หลักสูตร</Link></li>
          <li><Link className="navLink" href="/about">เกี่ยวกับเรา</Link></li>
        </ul>
      </nav>
    </header>
  );
}