import Link from "next/link";
import { addDays, startOfWeek, formatDateLabel, buildTodosHref } from "../lib/date";

// 일간 네비게이터: 이전/다음 날로 이동. 날짜를 옮기면 그 날이 속한 주로 주간 뷰도 맞춤.
export default function DateNavigator({
  selectedDate,
  filter,
}: {
  selectedDate: string;
  filter: string;
}) {
  const prevDate = addDays(selectedDate, -1);
  const nextDate = addDays(selectedDate, 1);

  const arrow =
    "flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 " +
    "bg-white text-lg text-brand hover:border-brand hover:bg-brand hover:text-white";

  return (
    <div className="mb-4 flex items-center justify-between gap-2">
      <Link
        href={buildTodosHref({ date: prevDate, week: startOfWeek(prevDate), filter })}
        className={arrow}
      >
        ‹
      </Link>
      <span className="text-base font-semibold">
        {formatDateLabel(selectedDate)}
      </span>
      <Link
        href={buildTodosHref({ date: nextDate, week: startOfWeek(nextDate), filter })}
        className={arrow}
      >
        ›
      </Link>
    </div>
  );
}
