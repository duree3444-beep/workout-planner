import { Fragment } from 'react';
import Link from 'next/link';
import SlideDeck from '@/components/SlideDeck';
import routines from '@/data/routines';
import { typeInfo, areaLabels } from '@/lib/labels';

export const metadata = {
  title: '전체 설명',
  description: '운동 루틴 플래너의 구조, 사용한 기술, 선택한 이유를 정리한 발표 자료',
};

const typeKeys = Object.keys(typeInfo);
const areaKeys = Object.keys(areaLabels);

// 기술 카드: [이름, 어디에, 왜]
const techSlides = [
  {
    eyebrow: '사용한 기술 ①',
    title: '화면을 만드는 기본기',
    cards: [
      ['컴포넌트 + Props', 'RoutineCard 하나로 행 12개, LevelBar는 목록·상세 공용', '한 번 만들어 재사용하고, 기본값(level = 1)으로 값이 빠져도 안전합니다.'],
      ['조건부 렌더링', '완료 버튼, “내가 추가” 배지, 빈 결과 화면, LevelBar(onChange 유무)', '상태와 Props에 따라 화면이 달라지기 때문입니다.'],
      ['map + key', '루틴 행 · 방식 메뉴 · 운동 구성 목록', '데이터만 늘리면 화면이 자동으로 늘어납니다. key는 고유한 id를 씁니다.'],
    ],
  },
  {
    eyebrow: '사용한 기술 ②',
    title: '입력에 반응하기',
    cards: [
      ['Controlled Input', '검색창, 루틴 추가 폼', '입력하는 즉시 목록이 걸러집니다.'],
      ['독립된 state 여러 개', 'keyword · type · area · sort', '서로 영향을 주지 않아, 조건을 겹쳐서 고를 수 있습니다.'],
      ['파생 데이터', '걸러진·정렬된 목록, 방식별 개수, 달성률', '계산할 수 있는 값은 저장하지 않아 숫자가 어긋나지 않습니다.'],
    ],
  },
  {
    eyebrow: '사용한 기술 ③',
    title: '데이터 공유와 저장',
    cards: [
      ['State 끌어올리기', 'WorkoutBoard가 루틴 목록 보유', '행의 체크가 통계에 반영되려면 공통 부모가 가져야 합니다.'],
      ['불변성', '체크 · 강도 · 추가 · 삭제', '새 배열로 교체해야 React가 변경을 알아챕니다.'],
      ['useEffect + localStorage', '루틴 목록, 테마 선택 저장', 'DB 없이도 새로고침 후 상태가 유지됩니다.'],
      ['ssr: false', 'WorkoutBoardNoSSR', '서버에는 localStorage가 없어서 이 조각만 브라우저에서 그립니다.'],
      ['JSON', 'API 응답, localStorage 저장', '문자열만 다루는 곳에 데이터를 실어 보내는 형식입니다.'],
    ],
  },
  {
    eyebrow: '사용한 기술 ④',
    title: '페이지 나누기와 배포 (Next.js)',
    cards: [
      ['서버 / 클라이언트 컴포넌트', '메인·상세는 서버, 보드·폼은 클라이언트', '움직여야 하는 곳만 브라우저 코드로 보냅니다.'],
      ['동적 경로 [id]', '/routines/1 ~ 12', '파일 하나로 상세 12개를 만들고, 없는 번호는 notFound()로 안내합니다.'],
      ['generateStaticParams · generateMetadata', '루틴 상세 페이지', '미리 만들어 빠르고, 루틴마다 탭 제목이 달라집니다.'],
      ['Link', '상단 메뉴, 루틴 제목', '페이지 새로고침 없이 이동합니다.'],
      ['Route Handler', '/api/routines', '조건(?type=, ?area=)을 받아 JSON으로 답합니다.'],
      ['공통 layout', 'Header, 탭 제목 템플릿', '한 번 만들면 모든 페이지에 적용됩니다.'],
    ],
  },
  {
    eyebrow: '사용한 기술 ⑤',
    title: '화면 상태 처리',
    cards: [
      ['다크 / 라이트 전환', 'ThemeToggle · CSS 변수 · localStorage', '색을 변수로 모아 두고 data-theme 값만 바꿉니다. 선택은 저장되어 새로고침해도 유지됩니다.'],
      ['loading.js · error.js', '로딩 화면 · 오류 화면', '데이터를 기다리거나 오류가 나도 빈 화면 대신 안내를 보여 줍니다.'],
      ['빈 결과 화면', '조건에 맞는 루틴이 없을 때', '안내 문구와 “필터 초기화” 버튼으로 바로 되돌아갈 수 있습니다.'],
    ],
  },
];

const flow = [
  ['클릭', '“오늘 완료” 버튼을 누릅니다.'],
  ['요청', '루틴 행이 받은 함수 onToggleDone(id)를 호출합니다.'],
  ['교체', 'WorkoutBoard가 새 배열로 state를 바꿉니다.'],
  ['계산', '완료 개수·시간·달성률을 다시 계산합니다.'],
  ['저장', 'useEffect가 localStorage에 저장합니다.'],
];

export default function GuidePage() {
  return (
    <SlideDeck>
      {/* 1. 표지 */}
      <section className="slide dark center">
        <div className="slide-inner">
          <p className="eyebrow">프론트엔드 프레임워크 활용 · 프로젝트 발표</p>
          <h1 className="big">💪 운동 루틴 플래너</h1>
          <p className="lead">서킷 · 인터벌 · 근력 · 크로스핏 루틴을<br />찾고, 체크하고, 기록하는 정적 웹사이트</p>
        </div>
      </section>

      {/* 2. 무엇을 만들었나 */}
      <section className="slide">
        <div className="slide-inner">
          <p className="eyebrow">프로젝트 소개</p>
          <h2>무엇을 만들었나</h2>
          <div className="grid3">
            <div className="tile"><span className="icon">🔍</span><b>찾기</b><p>검색, 운동 방식 메뉴, 부위 선택을 겹쳐서 원하는 루틴을 찾습니다.</p></div>
            <div className="tile"><span className="icon">✅</span><b>체크하기</b><p>오늘 끝낸 루틴을 체크하고 강도를 바꾸고, 새 루틴을 추가·삭제합니다.</p></div>
            <div className="tile"><span className="icon">📊</span><b>기록 보기</b><p>운동한 시간과 달성률을 통계와 진행 막대로 바로 확인합니다.</p></div>
          </div>
          <p className="badge-line"><span className="pill">정적 웹사이트</span> 서버 DB 없이, 기본 데이터는 코드에 두고 내 변경은 브라우저에 저장합니다.</p>
        </div>
      </section>

      {/* 3. 왜 이 주제 — 방식 × 부위 표 */}
      <section className="slide">
        <div className="slide-inner">
          <p className="eyebrow">주제 선정</p>
          <h2>방식 × 부위, 두 기준으로 12개 루틴</h2>
          <div className="matrix">
            <div />
            {typeKeys.map((t) => (
              <div key={t} className="mh">{typeInfo[t].emoji} {typeInfo[t].label}</div>
            ))}
            {areaKeys.map((a) => (
              <Fragment key={a}>
                <div className="ml">{areaLabels[a]}</div>
                {typeKeys.map((t) => {
                  const r = routines.find((x) => x.type === t && x.area === a);
                  return (
                    <div key={`${a}-${t}`} className="mc">
                      {r ? <><b>{r.title}</b><span>{r.minutes}분 · 강도 {r.level}</span></> : '—'}
                    </div>
                  );
                })}
              </Fragment>
            ))}
          </div>
          <p className="caption">기준이 둘이라서 서로 독립된 state가 함께 움직이는 모습을 보여 주기 좋습니다.</p>
        </div>
      </section>

      {/* 4. 사이트 구성 */}
      <section className="slide">
        <div className="slide-inner">
          <p className="eyebrow">사이트 구성</p>
          <h2>주소는 4개입니다</h2>
          <div className="grid4">
            <a className="tile link" href="/"><code>/</code><b>루틴 목록</b><p>검색 · 분류 · 정렬 · 체크 · 추가 · 삭제</p></a>
            <a className="tile link" href="/routines/1"><code>/routines/[id]</code><b>루틴 상세</b><p>운동 구성과 방식 설명. 루틴마다 주소가 하나씩</p></a>
            <a className="tile link" href="/api/routines?type=crossfit"><code>/api/routines</code><b>JSON API</b><p>?type= ?area= 로 골라서 응답</p></a>
            <Link className="tile link" href="/guide"><code>/guide</code><b>전체 설명</b><p>지금 보고 있는 발표 화면</p></Link>
          </div>
          <p className="caption">타일을 누르면 실제 화면으로 이동합니다.</p>
        </div>
      </section>

      {/* 5. 폴더 구조 */}
      <section className="slide">
        <div className="slide-inner">
          <p className="eyebrow">폴더 구조</p>
          <h2>역할별로 나눴습니다</h2>
          <div className="grid2">
            <pre className="code">{`workout-planner/
├─ app/            화면(페이지)
│  ├─ layout.js    공통 틀
│  ├─ page.js      메인
│  ├─ loading.js · error.js  로딩·오류
│  ├─ guide/       발표 화면
│  ├─ routines/[id]/  상세
│  └─ api/routines/   API
├─ components/     화면 조각
├─ data/routines.js  루틴 12개
└─ lib/labels.js     이름표`}</pre>
            <div className="stack">
              <div className="tile slim"><b>app/</b><p>폴더 이름이 곧 주소입니다.</p></div>
              <div className="tile slim"><b>components/</b><p>여러 곳에서 쓰는 화면 조각입니다.</p></div>
              <div className="tile slim"><b>data/</b><p>데이터만 고치면 화면이 바뀝니다.</p></div>
              <div className="tile slim"><b>lib/</b><p>화면과 서버가 함께 쓰는 이름표입니다.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 컴포넌트 구조 */}
      <section className="slide">
        <div className="slide-inner">
          <p className="eyebrow">컴포넌트 구조</p>
          <h2>어디까지 서버이고, 어디부터 브라우저인가</h2>
          <p className="legend">
            <span className="dot server" /> 서버에서 완성 &nbsp;&nbsp;
            <span className="dot client" /> 브라우저에서 동작
          </p>
          <div className="ctree">
            <div className="node server">RootLayout</div>
            <div className="indent">
              <div className="node server">Header</div>
              <div className="node server">Home (page.js) <small>루틴 데이터를 Props로 전달</small></div>
              <div className="indent">
                <div className="node client">WorkoutBoardNoSSR <small>브라우저에서만 그리도록 연결</small></div>
                <div className="indent">
                  <div className="node client">WorkoutBoard <small>루틴 · 검색어 · 방식 · 부위 · 정렬 state</small></div>
                  <div className="indent row">
                    <div className="node">Stats</div>
                    <div className="node">FilterPanel</div>
                    <div className="node client">RoutineForm</div>
                    <div className="node">RoutineList</div>
                  </div>
                  <div className="indent row">
                    <div className="node">RoutineCard × N</div>
                    <div className="node">LevelBar <small>상세 페이지에서도 재사용</small></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 핵심 원리 */}
      <section className="slide">
        <div className="slide-inner">
          <p className="eyebrow">핵심 원리</p>
          <h2>값은 아래로, 요청은 위로</h2>
          <div className="flowchart">
            <div className="fc-top"><b>WorkoutBoard</b><span>routines state를 가진 대장</span></div>
            <div className="fc-arrows">
              <div className="down">⬇ Props (값)</div>
              <div className="up">⬆ 함수 호출 (요청)</div>
            </div>
            <div className="fc-row">
              <div className="tile slim"><b>Stats</b><p>값을 받아 통계를 보여 줍니다.</p></div>
              <div className="tile slim"><b>FilterPanel</b><p>onTypeChange · onAreaChange로 분류 변경을 요청합니다.</p></div>
              <div className="tile slim"><b>RoutineForm</b><p>onAddRoutine으로 추가를 요청합니다.</p></div>
              <div className="tile slim"><b>RoutineList</b><p>안의 RoutineCard가 onToggleDone 등으로 변경을 요청합니다.</p></div>
            </div>
          </div>
          <p className="caption">그래서 목록에서 체크하면 통계도 함께 바뀝니다.</p>
        </div>
      </section>

      {/* 8~11. 기술 카드 */}
      {techSlides.map((s) => (
        <section className="slide" key={s.title}>
          <div className="slide-inner">
            <p className="eyebrow">{s.eyebrow}</p>
            <h2>{s.title}</h2>
            <div className={s.cards.length > 4 ? 'tech-grid dense' : 'tech-grid'}>
              {s.cards.map(([name, where, why]) => (
                <div key={name} className="tcard">
                  <h3>{name}</h3>
                  <p><span className="tag where">어디에</span>{where}</p>
                  <p><span className="tag why">왜</span>{why}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* 12. 버튼 하나가 움직이는 과정 */}
      <section className="slide">
        <div className="slide-inner">
          <p className="eyebrow">동작 과정</p>
          <h2>“오늘 완료” 버튼을 누르면</h2>
          <ol className="steps">
            {flow.map(([title, text], i) => (
              <li key={title}>
                <span className="num">{i + 1}</span>
                <b>{title}</b>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </SlideDeck>
  );
}
