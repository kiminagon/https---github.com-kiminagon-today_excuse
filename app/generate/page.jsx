"use client";

import { useRouter } from "next/navigation";

export default function GeneratePage() {
  const router = useRouter();

  const handleSelect = (type) => {
    localStorage.setItem("type", type);
    router.push("/result");
  };

  return (
    <>
      <h2>言い訳の感じを選んでください</h2>

      <div className="actions">
        <button onClick={() => handleSelect("careful")}>
          慎重に検討してそうな言い訳
        </button>

        <button onClick={() => handleSelect("busy")}>
          忙しそうに見える言い訳
        </button>

        <button onClick={() => handleSelect("logical")}>
          理屈っぽい言い訳
        </button>

        <button onClick={() => handleSelect("decisive")}>
          開き直ってる言い訳
        </button>
      </div>
    </>
  );
}
