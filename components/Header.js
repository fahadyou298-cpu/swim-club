import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo">
        <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="19" fill="#fff" />
          <path d="M6 24c3-3 6-3 9 0s6 3 9 0 6-3 9 0M6 30c3-3 6-3 9 0s6 3 9 0 6-3 9 0" fill="none" stroke="#0a5fa8" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="22" cy="13" r="4" fill="#0a5fa8" />
        </svg>
        Splash Swim Club
      </Link>
    </header>
  );
}
