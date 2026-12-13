import Link from 'next/link';

export const metadata = {
  title: '전체 설명',
  description: '운동 루틴 플래너의 구조, 사용한 기술, 선택한 이유',
};

const toc = [
  { id: 'intro', label: '프로젝트 소개' },
  { id: 'pages', label: '화면과 주소' },
  { id: 'tree', label: '폴더 구조' },
  { id: 'components', label: '컴포넌트 구조' },
  { id: 'tech', label: '사용한 기술과 이유' },
  { id: 'flow', label: '데이터 흐름' },
  { id: 'journey', label: '개선 과정' },
  { id: 'limits', label: '한계와 개선 방향' },
  { id: 'run', label: '실행·배포' },
];

const pages = [
  { url: '/', kind: 'Server → Client', what: '루틴 목록. 검색·탭·체크·추가·삭제', file: 'app/page.js' },
  { url: '/routines/[id]', kind: 'Server', what: '루틴 상세. 운동 구성과 방식 설명', file: 'app/routines/[id]/page.js' },
  { url: '/guide', kind: 'Server', what: '지금 보고 있는 설명 페이지', file: 'app/guide/page.js' },
  { url: '/api/routines', kind: 'Route Handler', what: 'JSON API. ?type= ?area= 로 거르기', file: 'app/api/routines/route.js' },
  { url: '없는 주소', kind: 'Server', what: '404 안내 화면', file: 'app/not-found.js' },
];

const tree = `workout-planner/
├─ app/
│  ├─ layout.js            공통 틀: Header + 탭 제목 템플릿
│  ├─ page.js              메인(Server). 데이터를 Props로 내려줌
│  ├─ globals.css          전체 스타일
│  ├─ not-found.js         없는 주소 화면
│  ├─ guide/page.js        전체 설명(이 페이지)
│  ├─ routines/[id]/page.js  루틴 상세(동적 경로)
│  └─ api/routines/route.js  JSON API
├─ components/
│  ├─ Header.js            상단 메뉴 (Server)
│  ├─ WorkoutBoardNoSSR.js 브라우저에서만 그리도록 연결 (Client)
│  ├─ WorkoutBoard.js      state의 주인. 검색·탭·저장 (Client)
│  ├─ Stats.js             통계 표시
│  ├─ RoutineForm.js       루틴 추가 폼 (Client)
│  └─ RoutineCard.js       루틴 카드 1개
├─ data/routines.js        루틴 12개 (정적 데이터)
└─ lib/labels.js           운동 방식·부위 이름표`;

const tech = [
  {
    group: '컴포넌트와 화면 그리기',
    rows: [
      ['컴포넌트 분리 · Props 구조분해와 기본값', 'RoutineCard, Stats', '같은 카드를 여러 번 재사용하고, 값이 빠져도 화면이 깨지지 않게 하려고 `level = 1` 같은 기본값을 둡니다.'],
      ['조건부 렌더링 (`&&`, `? :`)', '“내가 추가” 배지, 완료 버튼 문구, 상세의 plan', '상태에 따라 보여줄 내용이 달라서 JSX 안에서 바로 분기합니다.'],
      ['`map` + `key`', '카드 목록, 탭 버튼, 운동 구성', '배열 데이터를 화면으로 바꾸는 가장 간단한 방법입니다. `key`는 고유한 `id`를 써서 React가 항목을 구별하게 합니다.'],
    ],
  },
  {
    group: '이벤트와 State',
    rows: [
      ['Controlled Input', '검색창, 추가 폼', '입력값을 state가 갖게 하면 입력하는 즉시 목록 필터와 연결됩니다.'],
      ['독립된 state 여러 개', '`keyword`, `type`, `area`', '검색어·방식·부위가 서로 영향을 주지 않아서, 조건을 겹쳐서 거를 수 있습니다.'],
      ['파생 데이터', '`filtered`, `doneMinutes`, `percent`', '계산할 수 있는 값은 state로 만들지 않습니다. 목록과 통계가 어긋나는 버그를 원천 차단합니다.'],
    ],
  },
  {
    group: '컴포넌트 연결과 Effect',
    rows: [
      ['State 끌어올리기', '`routines`를 `WorkoutBoard`가 보유', '통계(Stats)와 카드(RoutineCard)가 같은 데이터를 봐야 해서 공통 부모에 둡니다. 카드 안에 두면 통계가 바뀌지 않습니다.'],
      ['불변성 (`map`/`filter`/전개 연산자)', '체크, 강도, 추가, 삭제 함수', '배열을 직접 고치지 않고 새 배열로 교체해야 React가 변경을 알아채고 다시 그립니다.'],
      ['`useEffect` + localStorage', '`routines`가 바뀔 때마다 저장', '서버 DB가 없으니 브라우저 저장소로 새로고침 후에도 상태를 유지합니다. 저장은 렌더링 밖의 일이라 Effect를 씁니다.'],
      ['`dynamic(..., { ssr: false })`', 'WorkoutBoardNoSSR', '서버에는 localStorage가 없어서 그대로 쓰면 오류가 납니다. 이 컴포넌트만 브라우저에서 그리게 했습니다.'],
    ],
  },
  {
    group: '라우팅과 배포 (Next.js)',
    rows: [
      ['Server / Client Component 분리', 'page.js·상세는 Server, Board·Form은 `use client`', '상호작용이 필요한 곳만 Client로 두면 브라우저로 보내는 JavaScript가 줄어듭니다.'],
      ['`Link`', 'Header, 카드 제목', '페이지 전체를 새로고침하지 않고 이동합니다.'],
      ['동적 경로 `[id]` + `notFound()`', '/routines/[id]', '페이지 파일 하나로 루틴 12개의 상세를 만들고, 없는 번호는 404로 보냅니다.'],
      ['`generateStaticParams` · `generateMetadata`', '상세 페이지', '주소를 빌드할 때 미리 만들어 두고, 루틴마다 다른 탭 제목을 붙입니다.'],
      ['`Suspense`', '상세 페이지', '이 프로젝트는 Cache Components 설정이 켜져 있어서, 주소의 `id`를 읽는 부분을 Suspense로 감쌌습니다.'],
      ['Route Handler', '/api/routines', '`?type=crossfit&area=lower`처럼 조건을 받아 JSON을 돌려줍니다. 데이터 접근 방식을 보여주는 예시입니다.'],
      ['공통 `layout.js`', 'Header와 metadata template', '모든 페이지에 같은 메뉴와 “페이지명 | 운동 루틴 플래너” 형식의 탭 제목을 적용합니다.'],
    ],
  },
];

const journey = [
  { step: '입문', text: '카드 컴포넌트와 Props, 조건부 렌더링, 목록 렌더링으로 “보여주기만 하는” 화면을 만들었습니다.' },
  { step: '이벤트와 State', text: '검색창, 탭, 체크 버튼을 붙여 화면이 사용자 입력에 반응하게 했습니다.' },
  { step: 'State 공유와 Effect', text: '체크 상태가 카드 안에만 있어 통계가 안 바뀌는 문제를, state를 부모로 올려 해결했습니다. 추가·삭제와 localStorage 저장도 더했습니다.' },
  { step: '라우팅·데이터·배포', text: '상세 페이지, API, 공통 Header, 탭 제목을 더해 여러 페이지로 확장하고 배포했습니다.' },
];

const limits = [
  ['DB가 없습니다.', '기본 루틴 12개는 코드(`data/routines.js`)에 들어 있고, 사용자가 바꾼 내용은 각자 브라우저의 localStorage에만 저장됩니다. 기기를 바꾸면 보이지 않습니다.'],
  ['직접 추가한 루틴은 상세 페이지가 없습니다.', '상세 페이지는 서버가 코드의 데이터로 만들기 때문에 브라우저에만 있는 루틴을 알 수 없습니다. 그래서 “내가 추가” 배지만 붙이고 링크를 걸지 않았습니다.'],
  ['삭제·수정한 내용은 서버 재시작으로 돌아오지 않습니다.', '변경 내용이 브라우저에 저장되기 때문입니다. 그래서 “기본 루틴으로 되돌리기” 버튼이 서버가 준 기본 데이터(Props)로 state를 되돌립니다.'],
  ['상세 페이지의 강도는 처음 값 그대로입니다.', '목록에서 강도를 바꿔도 서버가 만든 상세에는 반영되지 않습니다.'],
  ['개선 방향', '데이터베이스와 로그인을 붙이면 기기 간 동기화, 사용자별 루틴, 직접 추가한 루틴의 상세 페이지까지 해결할 수 있습니다.'],
];

// `백틱` 으로 감싼 부분을 <code>로 바꿔 그린다
function Rich({ text }) {
  return text.split('`').map((part, i) =>
    i % 2 ? <code key={i}>{part}</code> : <span key={i}>{part}</span>
  );
}

export default function GuidePage() {
  return (
    <main className="guide">
      <aside className="toc">
        <b>목차</b>
        <ol>
          {toc.map((item) => (
            <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
          ))}
        </ol>
      </aside>

      <article>
        <h1>운동 루틴 플래너 — 전체 설명</h1>
        <p className="lead">구조와 사용한 기술, 그리고 왜 그렇게 만들었는지를 정리한 발표용 문서입니다.</p>

        <section id="intro">
          <h2>1. 프로젝트 소개</h2>
          <p>
            서킷·인터벌·근력·크로스핏 루틴을 <b>운동 방식</b>과 <b>부위(상체·하체·전신)</b>로 찾고,
            오늘 끝낸 루틴을 체크하면서 <b>운동한 시간과 달성률</b>을 확인하는 사이트입니다.
          </p>
          <div className="cards3">
            <div><b>정적 웹사이트</b><p>서버 DB가 없습니다. 기본 데이터는 코드에 포함되고, 사용자의 변경은 브라우저에 저장됩니다.</p></div>
            <div><b>왜 이 주제?</b><p>방식과 부위, 두 기준으로 거르는 구조라서 state가 서로 독립적으로 동작하는 모습을 보여주기 좋습니다.</p></div>
            <div><b>핵심 기능</b><p>검색 · 방식 탭 · 부위 필터 · 완료 체크 · 강도 수정 · 추가/삭제 · 상세 · API</p></div>
          </div>
        </section>

        <section id="pages">
          <h2>2. 화면과 주소</h2>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>주소</th><th>종류</th><th>역할</th><th>파일</th></tr></thead>
              <tbody>
                {pages.map((p) => (
                  <tr key={p.url}>
                    <td><code>{p.url}</code></td>
                    <td>{p.kind}</td>
                    <td>{p.what}</td>
                    <td><code>{p.file}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">
            바로 가 보기: <Link href="/">루틴 목록</Link> · <Link href="/routines/1">상세 예시</Link> ·{' '}
            <a href="/api/routines?type=crossfit">API 예시</a>
          </p>
        </section>

        <section id="tree">
          <h2>3. 폴더 구조</h2>
          <pre className="code">{tree}</pre>
          <p>
            <b>왜 이렇게 나눴나?</b> 화면 단위(<code>app/</code>), 재사용 조각(<code>components/</code>),
            데이터(<code>data/</code>), 공유 상수(<code>lib/</code>)를 분리해서 파일 이름만 봐도 역할을 알 수 있게 했습니다.
          </p>
        </section>

        <section id="components">
          <h2>4. 컴포넌트 구조</h2>
          <div className="ctree">
            <div className="node server">RootLayout <small>Server</small></div>
            <div className="indent">
              <div className="node server">Header <small>Server</small></div>
              <div className="node server">Home (app/page.js) <small>Server · routines를 Props로 전달</small></div>
              <div className="indent">
                <div className="node client">WorkoutBoardNoSSR <small>Client · ssr:false 연결용</small></div>
                <div className="indent">
                  <div className="node client">WorkoutBoard <small>Client · routines / keyword / type / area state</small></div>
                  <div className="indent">
                    <div className="node">Stats <small>통계 표시</small></div>
                    <div className="node client">RoutineForm <small>Client · 입력 4개 state</small></div>
                    <div className="node">RoutineCard × N <small>카드 1개</small></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p>
            <span className="dot server" /> Server Component &nbsp;
            <span className="dot client" /> Client Component &nbsp;
            <span className="dot" /> 부모를 따라가는 컴포넌트
          </p>
          <p>
            <b>왜 이렇게?</b> 데이터를 가진 <code>WorkoutBoard</code>가 통계, 폼, 카드의 공통 부모입니다.
            값은 <b>Props로 아래로</b>, 변경 요청은 <b>함수(<code>onToggleDone</code> 등)로 위로</b> 전달합니다.
          </p>
        </section>

        <section id="tech">
          <h2>5. 사용한 기술과 이유</h2>
          {tech.map((g) => (
            <div key={g.group} className="tech-group">
              <h3>{g.group}</h3>
              <div className="tbl-wrap">
                <table>
                  <thead><tr><th>기술</th><th>사용한 곳</th><th>왜 이렇게 했나</th></tr></thead>
                  <tbody>
                    {g.rows.map(([name, where, why]) => (
                      <tr key={name}>
                        <td><Rich text={name} /></td>
                        <td><Rich text={where} /></td>
                        <td><Rich text={why} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>

        <section id="flow">
          <h2>6. 데이터 흐름 — “오늘 완료” 버튼을 누르면</h2>
          <ol className="flow">
            <li><b>클릭</b> <code>RoutineCard</code>의 버튼에서 <code>onToggleDone(id)</code> 호출</li>
            <li><b>요청 전달</b> 부모 <code>WorkoutBoard</code>의 <code>toggleDone</code>이 실행됨</li>
            <li><b>state 교체</b> <code>map</code>으로 새 배열을 만들어 <code>setRoutines</code></li>
            <li><b>다시 그리기</b> 파생 데이터(완료 개수, 시간, 달성률)가 다시 계산되어 <code>Stats</code>가 갱신됨</li>
            <li><b>저장</b> <code>routines</code>가 바뀌었으므로 <code>useEffect</code>가 localStorage에 저장</li>
          </ol>
        </section>

        <section id="journey">
          <h2>7. 개선 과정</h2>
          <p>한 번에 완성한 것이 아니라 단계마다 앞 단계의 한계를 고쳐 가며 만들었습니다.</p>
          <ol className="journey">
            {journey.map((j) => (
              <li key={j.step}><b>{j.step}</b><p>{j.text}</p></li>
            ))}
          </ol>
        </section>

        <section id="limits">
          <h2>8. 한계와 개선 방향</h2>
          <ul>
            {limits.map(([title, text]) => (
              <li key={title}><b>{title}</b> <Rich text={text} /></li>
            ))}
          </ul>
        </section>

        <section id="run">
          <h2>9. 실행·배포</h2>
          <pre className="code">{`npm install
npm run dev        # 개발 서버
npm run build      # 배포용 빌드
npm start          # 빌드 결과 실행`}</pre>
          <p>GitHub 저장소를 Vercel에 연결하면 푸시할 때마다 자동으로 다시 배포됩니다.</p>
        </section>

        <p className="note"><Link href="/">← 루틴 목록으로 돌아가기</Link></p>
      </article>
    </main>
  );
}
