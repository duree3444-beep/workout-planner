import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        <span className="logo-mark">W</span>
        <span>운동 루틴 플래너</span>
      </Link>
      <nav>
        <Link href="/">루틴</Link>
        <Link href="/api/routines" prefetch={false}>API</Link>
        <ThemeToggle />
        <Link href="/guide" className="guide-link">전체 설명 →</Link>
      </nav>
    </header>
  );
}
