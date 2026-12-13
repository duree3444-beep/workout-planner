'use client';

import dynamic from 'next/dynamic';

// localStorage는 브라우저에만 있으므로 WorkoutBoard는 서버 렌더링에서 제외한다
const WorkoutBoard = dynamic(() => import('@/components/WorkoutBoard'), {
  ssr: false,
  loading: () => <p className="loading">루틴을 불러오는 중...</p>,
});

export default function WorkoutBoardNoSSR({ routines }) {
  return <WorkoutBoard routines={routines} />;
}
