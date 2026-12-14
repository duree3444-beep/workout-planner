'use client';

import { useState, useEffect } from 'react';
import FilterPanel from '@/components/FilterPanel';
import RoutineList from '@/components/RoutineList';
import RoutineForm from '@/components/RoutineForm';
import Stats from '@/components/Stats';

const STORAGE_KEY = 'workout-planner';

export default function WorkoutBoard({ routines: initialRoutines }) {
  // 루틴 목록 state는 통계·카드·폼의 공통 부모인 여기에 둔다 (State 끌어올리기)
  const [routines, setRoutines] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialRoutines;
  });
  const [keyword, setKeyword] = useState('');
  const [type, setType] = useState('all');
  const [area, setArea] = useState('all');
  const [sort, setSort] = useState('default');

  // routines가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routines));
  }, [routines]);

  // 아래 함수들은 모두 새 배열을 만들어 state를 교체한다 (불변성)
  function toggleDone(id) {
    setRoutines(routines.map((r) => (r.id === id ? { ...r, isDone: !r.isDone } : r)));
  }

  function changeLevel(id, level) {
    setRoutines(routines.map((r) => (r.id === id ? { ...r, level } : r)));
  }

  function addRoutine(newRoutine) {
    setRoutines([...routines, { ...newRoutine, id: Date.now(), level: 3, isDone: false }]);
  }

  function removeRoutine(id) {
    setRoutines(routines.filter((r) => r.id !== id));
  }

  function resetToday() {
    setRoutines(routines.map((r) => ({ ...r, isDone: false })));
  }

  function resetFilters() {
    setKeyword('');
    setType('all');
    setArea('all');
  }

  // 서버 DB가 없으므로 "처음 상태"는 Props로 받은 기본 데이터다
  function restoreDefaults() {
    if (window.confirm('추가·삭제·수정한 내용이 모두 사라지고 기본 루틴 12개로 돌아갑니다. 계속할까요?')) {
      setRoutines(initialRoutines);
    }
  }

  // 파생 데이터: state로 만들지 않고 렌더링할 때마다 계산한다
  const doneRoutines = routines.filter((r) => r.isDone);
  const doneMinutes = doneRoutines.reduce((sum, r) => sum + r.minutes, 0);
  const percent = routines.length
    ? Math.round((doneRoutines.length / routines.length) * 100)
    : 0;

  const filtered = routines
    .filter((r) => type === 'all' || r.type === type)
    .filter((r) => area === 'all' || r.area === area)
    .filter((r) => r.title.includes(keyword.trim()));

  // sort는 원본을 바꾸므로 복사본([...])을 정렬한다
  const visible = [...filtered].sort((a, b) => {
    if (sort === 'minutes') return b.minutes - a.minutes;
    if (sort === 'level') return b.level - a.level;
    return 0;
  });

  const isFiltering = keyword.trim() !== '' || type !== 'all' || area !== 'all';

  return (
    <div className="layout">
      {/* 왼쪽: 오늘의 기록판 + 분류 선택 + 루틴 추가 */}
      <aside className="side">
        <Stats
          total={routines.length}
          doneCount={doneRoutines.length}
          doneMinutes={doneMinutes}
          percent={percent}
        />

        <FilterPanel
          type={type}
          area={area}
          routines={routines}
          onTypeChange={setType}
          onAreaChange={setArea}
        />

        <h2 className="side-title">새 루틴 추가</h2>
        <RoutineForm onAddRoutine={addRoutine} />

        <div className="side-actions">
          <button className="text-btn" onClick={resetToday}>↺ 오늘 완료 초기화</button>
          <button className="text-btn danger" onClick={restoreDefaults}>기본 루틴으로 되돌리기</button>
        </div>
      </aside>

      {/* 오른쪽: 검색·정렬 + 루틴 목록 */}
      <RoutineList
        routines={visible}
        defaultIds={initialRoutines.map((r) => r.id)}
        keyword={keyword}
        sort={sort}
        isFiltering={isFiltering}
        onKeywordChange={setKeyword}
        onSortChange={setSort}
        onResetFilters={resetFilters}
        onToggleDone={toggleDone}
        onChangeLevel={changeLevel}
        onRemove={removeRoutine}
      />
    </div>
  );
}
