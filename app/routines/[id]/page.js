import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import routines from '@/data/routines';
import LevelBar from '@/components/LevelBar';
import { typeInfo, areaLabels } from '@/lib/labels';

const findRoutine = (id) => routines.find((r) => r.id === Number(id));

// 빌드할 때 미리 만들어 둘 주소 목록: /routines/1 ~ /routines/12
export function generateStaticParams() {
  return routines.map((r) => ({ id: String(r.id) }));
}

// 루틴마다 다른 탭 제목
export async function generateMetadata({ params }) {
  const { id } = await params;
  const routine = findRoutine(id);
  return { title: routine ? routine.title : '없는 루틴' };
}

export default function RoutineDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 루틴 목록</Link>
      {/* 주소의 [id]를 읽는 동안 fallback을 먼저 보여준다 */}
      <Suspense fallback={<p className="loading">불러오는 중...</p>}>
        <RoutineDetail params={params} />
      </Suspense>
    </main>
  );
}

async function RoutineDetail({ params }) {
  const { id } = await params;
  const routine = findRoutine(id);

  if (!routine) notFound(); // 없는 번호 → 404 화면

  const info = typeInfo[routine.type];

  return (
    <article className="detail">
      <header className="detail-head">
        <div className="badges">
          <span className="badge type">{info.emoji} {info.label}</span>
          <span className="badge">{areaLabels[routine.area]}</span>
        </div>
        <h1>{routine.title}</h1>
        <p>{routine.desc}</p>
        <div className="detail-figures">
          <div><b>{routine.minutes}</b><span>분</span></div>
          <LevelBar level={routine.level} />
        </div>
      </header>

      <div className="detail-body">
        <div className="box">
          <b>{info.label}란?</b>
          <p>{info.summary}</p>
        </div>

        {routine.plan && <p className="plan">{routine.plan}</p>}

        <h2>운동 구성</h2>
        <ol className="exercises">
          {routine.exercises.map((ex) => (
            <li key={ex.name}>
              <span>{ex.name}</span>
              <b>{ex.amount}</b>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
