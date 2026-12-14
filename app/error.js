'use client';

// 페이지를 그리다 오류가 나면 앱이 멈추는 대신 이 화면을 보여 준다
export default function Error({ reset }) {
  return (
    <main>
      <div className="state-box">
        <b>문제가 발생했습니다</b>
        <p>잠시 후 다시 시도해 주세요.</p>
        <button className="text-btn" onClick={() => reset()}>다시 시도</button>
      </div>
    </main>
  );
}
