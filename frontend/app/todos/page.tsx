import Link from "next/link";
import { getTodos } from "../actions";
import TodoItem from "./TodoItem";
import FilterTabs from "./FilterTabs";
import DateNavigator from "./DateNavigator";
import WeekView from "./WeekView";
import { todayString, startOfWeek } from "../lib/date";

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string; week?: string; filter?: string }>;
}) {
  const sp = await searchParams;
  const selectedDate = sp.date ?? todayString();
  const weekStart = sp.week ?? startOfWeek(selectedDate);
  const current = sp.filter ?? "all";

  // 선택한 날짜 + 필터에 맞는 목록 (서버에서 필터링)
  const todos = await getTodos({ date: selectedDate, filter: current });

  // 주간 뷰의 날짜별 개수용: 전체 Todo를 받아 날짜별로 센다
  const allTodos = await getTodos();
  const counts: Record<string, number> = {};
  for (const t of allTodos) {
    counts[t.date] = (counts[t.date] ?? 0) + 1;
  }

  const emptyMessage =
    current === "active"
      ? "진행 중인 할 일이 없습니다."
      : current === "completed"
      ? "완료된 할 일이 없습니다."
      : "이 날짜에 할 일이 없습니다. 새로운 할 일을 추가해보세요!";

  const newHref = `/todos/new?date=${selectedDate}`;

  return (
    <main className="mx-auto my-10 w-full max-w-[480px] rounded-2xl bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-brand">할 일 목록</h1>
        <Link
          href={newHref}
          className="rounded-xl bg-brand px-4 py-2 text-sm text-white hover:bg-brand-dark"
        >
          + 새 할 일
        </Link>
      </div>

      <DateNavigator selectedDate={selectedDate} filter={current} />
      <WeekView
        weekStart={weekStart}
        selectedDate={selectedDate}
        filter={current}
        counts={counts}
      />
      <FilterTabs current={current} selectedDate={selectedDate} weekStart={weekStart} />

      {todos.length === 0 ? (
        <p className="py-10 text-center text-gray-400">{emptyMessage}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </main>
  );
}
