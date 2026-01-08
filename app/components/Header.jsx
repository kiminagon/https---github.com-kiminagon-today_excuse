// app/components/Header.tsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <Link href="/">今日の言い訳</Link>
    </header>
  );
}
