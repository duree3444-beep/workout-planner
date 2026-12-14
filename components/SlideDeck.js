'use client';

import { Children, useState, useEffect, useCallback } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import Link from 'next/link';

// 발표용 슬라이드 덱: 한 번에 한 장만 보여주고, 방향키·버튼·스와이프로 넘긴다
export default function SlideDeck({ children }) {
  const slides = Children.toArray(children);
  const total = slides.length;

  // index와 이동 방향을 한 state로 묶어, 방향에 맞는 애니메이션을 준다
  const [view, setView] = useState({ index: 0, dir: 'next' });
  const [touchX, setTouchX] = useState(null);

  const go = useCallback(
    (n) => {
      setView((cur) => {
        const index = Math.min(Math.max(n, 0), total - 1);
        return { index, dir: index >= cur.index ? 'next' : 'prev' };
      });
    },
    [total]
  );

  // 주소의 #번호로 시작 위치 복원 (새로고침해도 그 장에서 시작)
  useEffect(() => {
    function syncFromHash() {
      const n = parseInt(window.location.hash.slice(1), 10);
      if (n) go(n - 1);
    }
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash); // “처음으로” 같은 #링크 대응
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [go]);

  // 장이 바뀔 때마다 주소의 #번호 갱신
  useEffect(() => {
    window.history.replaceState(null, '', `#${view.index + 1}`);
  }, [view.index]);

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  }

  // 키보드 조작
  useEffect(() => {
    function onKeyDown(e) {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        go(view.index + 1);
      } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        go(view.index - 1);
      } else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(total - 1);
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, view.index, total]);

  function onTouchEnd(e) {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) go(view.index + (dx < 0 ? 1 : -1));
    setTouchX(null);
  }

  return (
    <div
      className="deck"
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <div className="deck-progress">
        <div style={{ width: `${((view.index + 1) / total) * 100}%` }} />
      </div>

      <div className="deck-top">
        <Link href="/">← 사이트로</Link>
        <span>운동 루틴 플래너</span>
        <div className="deck-tools">
          <ThemeToggle />
          <button onClick={toggleFullscreen} title="전체 화면 (F)">⛶ 전체 화면</button>
        </div>
      </div>

      {/* key가 바뀌면 새 요소로 취급되어 장이 바뀔 때마다 애니메이션이 다시 실행된다 */}
      <div key={view.index} className={`deck-stage ${view.dir}`}>
        {slides[view.index]}
      </div>

      <div className="deck-bottom">
        <button onClick={() => go(view.index - 1)} disabled={view.index === 0} aria-label="이전 장">◀</button>
        <div className="deck-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={i === view.index ? 'dot-btn on' : 'dot-btn'}
              onClick={() => go(i)}
              aria-label={`${i + 1}번째 장`}
            />
          ))}
        </div>
        <span className="deck-count">{view.index + 1} / {total}</span>
        <button onClick={() => go(view.index + 1)} disabled={view.index === total - 1} aria-label="다음 장">▶</button>
      </div>
    </div>
  );
}
