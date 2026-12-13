// 통계 표시 전용 컴포넌트: 계산된 값(Props)을 그리기만 한다
export default function Stats({ total, doneCount, doneMinutes, percent }) {
  return (
    <>
      <div className="stats">
        <div className="stat">전체 루틴 <b>{total}</b>개</div>
        <div className="stat">오늘 완료 <b>{doneCount}</b>개</div>
        <div className="stat">운동한 시간 <b>{doneMinutes}</b>분</div>
        <div className="stat">달성률 <b>{percent}</b>%</div>
      </div>
      <div className="bar">
        <div style={{ width: `${percent}%` }} />
      </div>
    </>
  );
}
