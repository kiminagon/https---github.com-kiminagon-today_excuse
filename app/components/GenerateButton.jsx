// app/components/GenerateButton.tsx
import Link from "next/link";

export default function GenerateButton() {
  return (
    <Link href="/generate">
      <button>言い訳を生成する</button>
    </Link>
  );
}
