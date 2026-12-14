import { typeInfo, areaLabels } from '@/lib/labels';

// 운동 방식 메뉴 + 부위 선택. 값은 Props로 받고, 바뀌면 부모가 준 함수를 호출한다.
export default function FilterPanel({ type, area, routines, onTypeChange, onAreaChange }) {
  const countOf = (key, value) => routines.filter((r) => r[key] === value).length;

  return (
    <>
      <h2 className="side-title">운동 방식</h2>
      <ul className="menu">
        <li>
          <button className={type === 'all' ? 'menu-item on' : 'menu-item'} onClick={() => onTypeChange('all')}>
            <span>전체</span><em>{routines.length}</em>
          </button>
        </li>
        {Object.entries(typeInfo).map(([key, info]) => (
          <li key={key}>
            <button className={type === key ? 'menu-item on' : 'menu-item'} onClick={() => onTypeChange(key)}>
              <span>{info.emoji} {info.label}</span><em>{countOf('type', key)}</em>
            </button>
          </li>
        ))}
      </ul>

      <h2 className="side-title">운동 부위</h2>
      <div className="areas">
        {[['all', '전체'], ...Object.entries(areaLabels)].map(([key, label]) => (
          <button key={key} className={area === key ? 'area on' : 'area'} onClick={() => onAreaChange(key)}>
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
