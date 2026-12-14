'use client';

import { useState, useEffect } from 'react';

const THEME_KEY = 'workout-planner-theme';

export default function ThemeToggle() {
  // 서버 렌더링 때는 알 수 없으므로 'dark'로 시작하고, 브라우저에서 실제 값을 읽어 맞춘다
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next; // CSS 변수가 바뀌며 전체 색이 바뀐다
    localStorage.setItem(THEME_KEY, next);
  }

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      title={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
    >
      {theme === 'dark' ? '☀ 라이트' : '☾ 다크'}
    </button>
  );
}
