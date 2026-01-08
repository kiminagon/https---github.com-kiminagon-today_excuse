// app/components/ExcuseCard.tsx
"use client";

export default function ExcuseCard({ text }) {
  const copyText = () => {
    navigator.clipboard.writeText(text);
    alert("コピーしました");
  };

  return (
    <div className="card">
      <p>{text}</p>
      <button onClick={copyText}>コピー</button>
    </div>
  );
}
