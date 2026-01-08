import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <header className="header">
          <a href="/">今日の言い訳</a>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}