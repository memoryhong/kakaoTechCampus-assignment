"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Todo } from "../actions";

// 브라우저에서 호출하는 API Route(route.ts) 주소 (.env.local의 NEXT_PUBLIC_API_URL)
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// 목록의 한 줄. 완료 토글·삭제는 사용자 인터랙션이라 Client Component로 분리.
export default function TodoItem({ todo }: { todo: Todo }) {
  const router = useRouter();
  const [error, setError] = useState("");

  // 완료 ↔ 미완료 토글: route.ts(PUT)를 거쳐 FastAPI로 전달
  async function toggle() {
    setError("");
    const res = await fetch(`${API_URL}/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    if (!res.ok) {
      setError("변경에 실패했어요.");
      return;
    }
    router.refresh(); // 목록(서버 컴포넌트)을 다시 불러와 화면 갱신
  }

  // 삭제: route.ts(DELETE)를 거쳐 FastAPI로 전달
  async function remove() {
    setError("");
    const res = await fetch(`${API_URL}/todos/${todo.id}`, { method: "DELETE" });
    if (!res.ok) {
      setError("삭제에 실패했어요.");
      return;
    }
    router.refresh();
  }

  return (
    <li className="flex flex-col gap-1 rounded-xl border border-gray-200 px-3.5 py-3">
      <div className="flex items-center gap-2.5">
        <span
          className={`flex-1 text-[15px] ${
            todo.completed ? "text-gray-400 line-through" : ""
          }`}
        >
          {todo.text}
        </span>
        <button
          onClick={toggle}
          className="text-[13px] text-gray-500 hover:text-brand"
        >
          {todo.completed ? "되돌리기" : "완료"}
        </button>
        <Link
          href={`/todos/${todo.id}`}
          className="text-[13px] text-gray-500 hover:text-brand"
        >
          수정
        </Link>
        <button
          onClick={remove}
          className="text-[13px] text-gray-500 hover:text-red-500"
        >
          삭제
        </button>
      </div>
      {error && <p className="text-[12px] text-red-500">{error}</p>}
    </li>
  );
}
