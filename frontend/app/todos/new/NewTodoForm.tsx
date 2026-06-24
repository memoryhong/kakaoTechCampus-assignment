"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDateLabel } from "../../lib/date";

// 브라우저에서 호출하는 API Route(route.ts) 주소 (.env.local의 NEXT_PUBLIC_API_URL)
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Client Component: 입력·제출 인터랙션 담당. 받은 date에 Todo를 추가한다.
export default function NewTodoForm({ date }: { date: string }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const backHref = `/todos?date=${date}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError("할 일을 입력해주세요.");
      return;
    }

    // 생성: route.ts(POST) → FastAPI. 어떤 날짜에 속하는지 date도 함께 전달
    const res = await fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed, date }),
    });

    // 요청이 실패하면(백엔드 다운·검증 오류 등) 화면을 넘기지 않고 안내
    if (!res.ok) {
      setError("추가에 실패했어요. 백엔드 서버가 켜져 있는지 확인해주세요.");
      return;
    }

    router.push(backHref);
    router.refresh();
  }

  return (
    <main className="mx-auto my-10 w-full max-w-[480px] rounded-2xl bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <h1 className="mb-1 text-[22px] font-bold text-brand">새 할 일</h1>
      <p className="mb-5 text-sm text-gray-500">{formatDateLabel(date)}에 추가</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="할 일을 입력하세요"
          className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-brand"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-xl bg-brand px-4 py-3 text-white hover:bg-brand-dark"
          >
            추가
          </button>
          <button
            type="button"
            onClick={() => router.push(backHref)}
            className="rounded-xl border px-4 py-3"
          >
            취소
          </button>
        </div>
      </form>
    </main>
  );
}
