"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleClick = (style) => {
    localStorage.setItem("style", style);
    router.push("/result");
  };

  return (
    <div className="container">
      <h1>今日の言い訳</h1>
      <p>今日は、どう言い訳しますか？</p>

      <div className="buttonGroup">
        <button onClick={() => handleClick("logical")}>
          論理的に言い訳する
        </button>
        <button onClick={() => handleClick("vague")}>
          ふんわり言い訳する
        </button>
        <button onClick={() => handleClick("overthink")}>
          無駄に考えすぎる
        </button>
      </div>
    </div>
  );
}
