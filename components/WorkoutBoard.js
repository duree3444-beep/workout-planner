'use client';

import { useState, useEffect } from 'react';
import RoutineCard from '@/components/RoutineCard';
import RoutineForm from '@/components/RoutineForm';
import Stats from '@/components/Stats';
import { typeInfo, areaLabels } from '@/lib/labels';

const STORAGE_KEY = 'workout-planner';

const typeTabs = [
  { key: 'all', label: '전체' },
  ...Object.entries(typeInfo).map(([key, info]) => ({ key, label: `${info.emoji} ${info.label}` })),
];

const areaTabs = [
  { key: 'all', label: '전체 부위' },
  ...Object.entries(areaLabels).map(([key, label]) => ({ key, label })),
];

export default function WorkoutBoard({ routines: initialRoutines }) {
  // 루틴 목록 state는 통계·카드·폼의 공통 부모인 여기에 둔다 (State 끌어올리기)
  const [routines, setRoutines] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialRoutines;
  });
  const [keyword, setKeyword] = useState('');
  const [type, setType] = useState('all');
  const [area, setArea] = useState('all');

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

  return (
    <section>
      <Stats
        total={routines.length}
        doneCount={doneRoutines.length}
        doneMinutes={doneMinutes}
        percent={percent}
      />

      <RoutineForm onAddRoutine={addRoutine} />

      <input
        className="search"
        type="text"
        placeholder="루틴 이름으로 검색"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {typeTabs.map((tab) => (
          <button
            key={tab.key}
            className={type === tab.key ? 'tab active' : 'tab'}
            onClick={() => setType(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tabs small">
        {areaTabs.map((tab) => (
          <button
            key={tab.key}
            className={area === tab.key ? 'tab active' : 'tab'}
            onClick={() => setArea(tab.key)}
          >
            {tab.label}
          </button>
        ))}
        <button className="tab reset" onClick={resetToday}>↺ 오늘 완료 초기화</button>
        <button className="tab" onClick={restoreDefaults}>기본 루틴으로 되돌리기</button>
      </div>

      <p>검색 결과 {filtered.length}개</p>

      {filtered.length === 0 ? (
        <p className="empty">조건에 맞는 루틴이 없습니다.</p>
      ) : (
        <div className="grid">
          {filtered.map((routine) => (
            <RoutineCard
              key={routine.id}
              {...routine}
              isCustom={!initialRoutines.some((r) => r.id === routine.id)}
              onToggleDone={toggleDone}
              onChangeLevel={changeLevel}
              onRemove={removeRoutine}
            />
          ))}
        </div>
      )}
    </section>
  );
}
