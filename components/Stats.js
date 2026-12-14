// 통계 표시 전용 컴포넌트: 계산된 값(Props)을 그리기만 한다
export default function Stats({ total, doneCount, doneMinutes, percent }) {
  return (
    <div className="dash">
      {/* --p 값 하나로 원형 진행 링을 그린다 */}
      <div className="ring" style={{ '--p': percent }}>
        <b>{percent}<small>%</small></b>
        <span>오늘 달성률</span>
      </div>
      <dl className="figures">
        <div><dt>전체 루틴</dt><dd>{total}<small>개</small></dd></div>
        <div><dt>오늘 완료</dt><dd>{doneCount}<small>개</small></dd></div>
        <div><dt>운동 시간</dt><dd>{doneMinutes}<small>분</small></dd></div>
      </dl>
    </div>
  );
}
