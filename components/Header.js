import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">💪 운동 루틴 플래너</Link>
      <nav>
        <Link href="/">루틴</Link>
        <Link href="/guide" className="guide-link">전체 설명</Link>
        <Link href="/api/routines" prefetch={false}>API</Link>
      </nav>
    </header>
  );
}
