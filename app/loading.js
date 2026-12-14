// 페이지 데이터를 준비하는 동안 자동으로 보여 주는 로딩 화면
export default function Loading() {
  return (
    <main>
      <div className="state-box">
        <div className="spinner" aria-hidden="true" />
        <b>루틴을 불러오는 중...</b>
      </div>
    </main>
  );
}
