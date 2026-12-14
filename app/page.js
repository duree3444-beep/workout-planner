import routines from '@/data/routines';
import WorkoutBoardNoSSR from '@/components/WorkoutBoardNoSSR';

export default function Home() {
  return (
    <main className="wide">
      <div className="hero">
        <p className="kicker">TODAY&apos;S TRAINING LOG</p>
        <h1>오늘의 운동 루틴</h1>
        <p className="lead">방식과 부위를 골라 루틴을 찾고, 끝낸 루틴을 체크해 보세요.</p>
      </div>
      {/* 데이터는 Props로 내려주고, 검색·탭·체크는 Client Component가 처리한다 */}
      <WorkoutBoardNoSSR routines={routines} />
    </main>
  );
}
