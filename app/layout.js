import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: { default: '운동 루틴 플래너', template: '%s | 운동 루틴 플래너' },
  description: '서킷·인터벌·근력·크로스핏 루틴을 관리하는 정적 웹사이트',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
