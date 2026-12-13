import Link from 'next/link';
import { typeInfo, areaLabels } from '@/lib/labels';

export default function RoutineCard({
  id,
  title,
  type,
  area,
  level = 1,          // 기본값
  minutes = 30,
  isDone = false,
  isCustom = false,
  onToggleDone,
  onChangeLevel,
  onRemove,
}) {
  return (
    <div className={isDone ? 'card done' : 'card'}>
      <div className="badges">
        <span className="badge type">{typeInfo[type].emoji} {typeInfo[type].label}</span>
        <span className="badge">{areaLabels[area]}</span>
        {isCustom && <span className="badge custom">내가 추가</span>}
      </div>

      <h3>
        {/* 직접 추가한 루틴은 서버에 데이터가 없으므로 상세 링크를 걸지 않는다 */}
        {isCustom ? title : <Link href={`/routines/${id}`}>{title}</Link>}
      </h3>

      <p className="meta">⏱ {minutes}분</p>

      <div className="level" aria-label="운동 강도">
        <span>강도</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            className="star-btn"
            aria-label={`강도 ${n}`}
            onClick={() => onChangeLevel(id, n)}
          >
            {n <= level ? '★' : '☆'}
          </button>
        ))}
      </div>

      <div className="card-actions">
        <button
          className={isDone ? 'btn done' : 'btn'}
          onClick={() => onToggleDone(id)}
        >
          {isDone ? '✅ 오늘 완료' : '⬜ 아직 안 함'}
        </button>
        <button className="btn ghost" onClick={() => onRemove(id)}>삭제</button>
      </div>
    </div>
  );
}
