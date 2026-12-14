import Link from 'next/link';
import LevelBar from '@/components/LevelBar';
import { typeInfo, areaLabels } from '@/lib/labels';

export default function RoutineCard({
  id,
  no,                 // 목록에서 보이는 순서 번호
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
    <li className={isDone ? 'row done' : 'row'}>
      <span className="no">{String(no).padStart(2, '0')}</span>

      <div className="row-main">
        <div className="badges">
          <span className="badge type">{typeInfo[type].emoji} {typeInfo[type].label}</span>
          <span className="badge">{areaLabels[area]}</span>
          {isCustom && <span className="badge custom">내가 추가</span>}
        </div>
        <h3>
          {/* 직접 추가한 루틴은 서버에 데이터가 없으므로 상세 링크를 걸지 않는다 */}
          {isCustom ? title : <Link href={`/routines/${id}`}>{title}</Link>}
        </h3>
      </div>

      <div className="row-time">
        <b>{minutes}</b>
        <span>분</span>
      </div>

      <LevelBar level={level} onChange={(n) => onChangeLevel(id, n)} />

      <div className="row-actions">
        <button
          className={isDone ? 'check on' : 'check'}
          aria-pressed={isDone}
          onClick={() => onToggleDone(id)}
        >
          {isDone ? '✓ 완료' : '대기'}
        </button>
        <button className="remove" aria-label={`${title} 삭제`} onClick={() => onRemove(id)}>삭제</button>
      </div>
    </li>
  );
}
