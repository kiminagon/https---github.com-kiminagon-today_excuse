"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const router = useRouter();
  const [excuse, setExcuse] = useState("");
  const [loading, setLoading] = useState(true);

  const style = typeof window !== "undefined"
    ? localStorage.getItem("style")
    : null;

    const generateExcuse = () => {
      const patterns = {
        logical: {
          intro: [
            "総合的に判断した結果、",
            "現状を冷静に分析したところ、",
            "様々な観点から検討した結果、"
          ],
          reason: [
            "現時点では着手すべきではないという結論に至ったため、",
            "実施によるメリットが明確ではなく、",
            "リスクが想定以上に存在しており、"
          ],
          end: [
            "今回は見送らせていただきます。",
            "現状維持が最適だと判断しました。",
            "今後の課題とさせてください。"
          ]
        },
    
        vague: {
          intro: [
            "なんとなくではあるのですが、",
            "正確に言語化するのは難しいのですが、",
            "個人的な感覚の話にはなってしまうのですが、"
          ],
          reason: [
            "今はそのタイミングではない気がしており、",
            "気持ちの整理が追いついておらず、",
            "しっくり来ていない状態でして、"
          ],
          end: [
            "今回は控えさせてください。",
            "少し時間をいただければと思います。",
            "また改めて考えます。"
          ]
        },
    
        overthink: {
          intro: [
            "あらゆる可能性を検討した結果、",
            "最悪のケースまで想定した上で、",
            "多角的にシミュレーションした結果、"
          ],
          reason: [
            "現段階での実行は最適解ではなく、",
            "将来的な影響が読み切れず",
            "判断材料が過剰に存在しており、"
          ],
          end: [
            "今回は踏み切れませんでした。",
            "決断を先送りする判断に至りました。",
            "結論を保留とさせてください。"
          ]
        }
      };
    
      const p = patterns[style];
    
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    
      return pick(p.intro) + pick(p.reason) + pick(p.end);
    };
    

  const generateWithLoading = () => {
    setLoading(true);
    setTimeout(() => {
      setExcuse(generateExcuse());
      setLoading(false);
    }, 1200);
  };

  useEffect(() => {
    if (!style) {
      router.push("/");
      return;
    }
    generateWithLoading();
  }, []);

  return (
    <div className="container">
      <h1>今日の言い訳</h1>

      <div className="card">
        {loading ? (
          <p className="loading">
            現在、言い訳を精査しています…
          </p>
        ) : (
          <p>{excuse}</p>
        )}
      </div>

      <div className="buttonGroup">
        <button onClick={generateWithLoading}>
          もう一回生成
        </button>
        <button onClick={() => router.push("/")}>
          他の言い訳を選ぶ
        </button>
      </div>
    </div>
  );
}

