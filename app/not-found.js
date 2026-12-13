import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1>😢 페이지를 찾을 수 없습니다</h1>
      <p>주소가 잘못되었거나 없는 루틴입니다.</p>
      <Link href="/" className="back">← 루틴 목록으로 돌아가기</Link>
    </main>
  );
}
