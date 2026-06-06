import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    const trimmed = text.trim();
    if (trimmed === "") {
      setError("할 일을 입력해주세요.");
      return;
    }
    onAdd(trimmed);
    setText("");
    setError("");
  }

  function handleKeyDown(event) {
    // 한글(IME) 조합 중 Enter는 무시 — 마지막 글자가 중복 추가되는 문제 방지.
    // React 합성 이벤트의 event.isComposing은 undefined일 수 있어
    // nativeEvent.isComposing과 keyCode 229(조합 중 키)를 함께 확인합니다.
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === "Enter") handleSubmit();
  }

  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="할 일을 입력하세요"
          className="flex-1 px-3.5 py-3 border border-gray-300 rounded-xl text-[15px] outline-none focus:border-brand"
        />
        <button
          onClick={handleSubmit}
          className="px-4 py-3 bg-brand text-white rounded-xl text-[15px] hover:bg-brand-dark"
        >
          추가
        </button>
      </div>
      <p className="min-h-[18px] text-[13px] text-red-500 mb-3">{error}</p>
    </div>
  );
}