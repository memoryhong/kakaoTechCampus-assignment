import Link from "next/link";
import { buildTodosHref } from "../lib/date";

const TABS = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

// 필터 상태를 URL(?filter=...)로 관리. 날짜·주 파라미터는 그대로 유지.
// Link로 이동하면 서버가 다시 렌더링되며 FastAPI에서 필터링된 목록을 받아온다.
export default function FilterTabs({
  current,
  selectedDate,
  weekStart,
}: {
  current: string;
  selectedDate: string;
  weekStart: string;
}) {
  return (
    <div className="mb-4 flex gap-1.5">
      {TABS.map((tab) => {
        const active = current === tab.value;
        const href = buildTodosHref({
          date: selectedDate,
          week: weekStart,
          filter: tab.value,
        });

        return (
          <Link
            key={tab.value}
            href={href}
            className={
              "flex-1 rounded-lg border py-2 text-center text-sm " +
              (active
                ? "border-brand bg-brand text-white"
                : "border-gray-300 bg-white text-gray-500 hover:border-brand")
            }
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
