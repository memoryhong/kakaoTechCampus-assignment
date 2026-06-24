"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Todo } from "../../actions";

// 브라우저에서 호출하는 API Route(route.ts) 주소 (.env.local의 NEXT_PUBLIC_API_URL)
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Client Component: 입력·완료 토글·저장·삭제 같은 인터랙션을 담당.
export default function EditTodoForm({ todo }: { todo: Todo }) {
  const [text, setText] = useState(todo.text);
  const [completed, setCompleted] = useState(todo.completed);
  const [error, setError] = useState("");
  const router = useRouter();

  // 수정 저장: route.ts(PUT) → FastAPI
  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError("내용을 입력해주세요.");
      return;
    }

    const res = await fetch(`${API_URL}/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed, completed }),
    });

    if (!res.ok) {
      setError("저장에 실패했어요. 잠시 후 다시 시도해주세요.");
      return;
    }

    router.push(`/todos?date=${todo.date}`);
    router.refresh();
  }

  // 삭제: route.ts(DELETE) → FastAPI
  async function handleDelete() {
    const res = await fetch(`${API_URL}/todos/${todo.id}`, { method: "DELETE" });

    if (!res.ok) {
      setError("삭제에 실패했어요. 잠시 후 다시 시도해주세요.");
      return;
    }

    router.push(`/todos?date=${todo.date}`);
    router.refresh();
  }

  return (
    <main className="mx-auto my-10 w-full max-w-[480px] rounded-2xl bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <h1 className="mb-5 text-[22px] font-bold text-brand">할 일 수정</h1>
      <form onSubmit={handleSave} className="flex flex-col gap-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-brand"
        />

        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          완료됨
        </label>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-xl bg-brand px-4 py-3 text-white hover:bg-brand-dark"
          >
            저장
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-xl border border-red-300 px-4 py-3 text-red-500"
          >
            삭제
          </button>
          <button
            type="button"
            onClick={() => router.push(`/todos?date=${todo.date}`)}
            className="rounded-xl border px-4 py-3"
          >
            취소
          </button>
        </div>
      </form>
    </main>
  );
}
