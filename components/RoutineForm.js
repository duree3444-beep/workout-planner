'use client';

import { useState } from 'react';
import { typeInfo, areaLabels } from '@/lib/labels';

export default function RoutineForm({ onAddRoutine }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('circuit');
  const [area, setArea] = useState('upper');
  const [minutes, setMinutes] = useState('30');

  function handleSubmit(e) {
    e.preventDefault(); // 새로고침되는 기본 동작 막기
    if (!title.trim()) return;

    onAddRoutine({
      title: title.trim(),
      type,
      area,
      minutes: Number(minutes) || 30,
    });
    setTitle('');
  }

  return (
    <form className="routine-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="f-title"
        placeholder="새 루틴 이름"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)} aria-label="운동 방식">
        {Object.entries(typeInfo).map(([key, info]) => (
          <option key={key} value={key}>{info.label}</option>
        ))}
      </select>
      <select value={area} onChange={(e) => setArea(e.target.value)} aria-label="운동 부위">
        {Object.entries(areaLabels).map(([key, label]) => (
          <option key={key} value={key}>{label}</option>
        ))}
      </select>
      <input
        className="minutes"
        type="number"
        min="1"
        value={minutes}
        onChange={(e) => setMinutes(e.target.value)}
        aria-label="운동 시간(분)"
      />
      <button type="submit" className="f-submit" disabled={!title.trim()}>+ 추가</button>
    </form>
  );
}
