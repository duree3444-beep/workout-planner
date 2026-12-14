import RoutineCard from '@/components/RoutineCard';

const sortOptions = [
  { key: 'default', label: '기본 순서' },
  { key: 'minutes', label: '시간 긴 순' },
  { key: 'level', label: '강도 높은 순' },
];

// 검색·정렬 바 + 결과 개수 + 목록(또는 빈 상태). 보여줄 목록은 부모가 계산해서 내려준다.
export default function RoutineList({
  routines,
  defaultIds,
  keyword,
  sort,
  isFiltering,
  onKeywordChange,
  onSortChange,
  onResetFilters,
  onToggleDone,
  onChangeLevel,
  onRemove,
}) {
  return (
    <section className="list-area">
      <div className="toolbar">
        <input
          className="search"
          type="text"
          placeholder="루틴 이름으로 검색"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
        <select className="sort" value={sort} onChange={(e) => onSortChange(e.target.value)} aria-label="정렬">
          {sortOptions.map((o) => (
            <option key={o.key} value={o.key}>{o.label}</option>
          ))}
        </select>
      </div>

      <p className="count">
        검색 결과 <b>{routines.length}</b>개
        {isFiltering && <button className="text-btn" onClick={onResetFilters}>필터 초기화</button>}
      </p>

      {routines.length === 0 ? (
        <div className="empty">
          <b>조건에 맞는 루틴이 없습니다.</b>
          <p>검색어나 분류를 바꿔 보세요.</p>
          <button className="text-btn" onClick={onResetFilters}>필터 초기화</button>
        </div>
      ) : (
        <ul className="rows">
          {routines.map((routine, index) => (
            <RoutineCard
              key={routine.id}
              {...routine}
              no={index + 1}
              isCustom={!defaultIds.includes(routine.id)}
              onToggleDone={onToggleDone}
              onChangeLevel={onChangeLevel}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
