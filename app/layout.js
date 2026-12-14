import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: { default: '운동 루틴 플래너', template: '%s | 운동 루틴 플래너' },
  description: '서킷·인터벌·근력·크로스핏 루틴을 관리하는 정적 웹사이트',
};

// 첫 화면이 그려지기 전에 저장된 테마를 적용해 색이 깜빡이지 않게 한다
const themeScript = `try{var t=localStorage.getItem('workout-planner-theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
