import Link from "next/link";
import {
  getWeekDays,
  parseDate,
  todayString,
  addDays,
  DAY_NAMES,
  buildTodosHref,
} from "../lib/date";

// 주간 뷰: 한 주를 한 줄로 보여주고, 날짜를 누르면 선택 날짜가 바뀜.
// counts: 날짜별 Todo 개수 (날짜 칸에 "N개" 표시)
export default function WeekView({
  weekStart,
  selectedDate,
  filter,
  counts,
}: {
  weekStart: string;
  selectedDate: string;
  filter: string;
  counts: Record<string, number>;
}) {
  const days = getWeekDays(weekStart);
  const today = todayString();

  const first = parseDate(days[0]);
  const last = parseDate(days[6]);
  const rangeLabel = `${first.getMonth() + 1}월 ${first.getDate()}일 - ${
    last.getMonth() + 1
  }월 ${last.getDate()}일`;

  const arrow =
    "flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 " +
    "bg-white text-base text-brand hover:border-brand hover:bg-brand hover:text-white";

  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center justify-between">
        <Link
          href={buildTodosHref({ date: selectedDate, week: addDays(weekStart, -7), filter })}
          className={arrow}
        >
          ‹
        </Link>
        <span className="text-sm font-semibold text-gray-600">{rangeLabel}</span>
        <Link
          href={buildTodosHref({ date: selectedDate, week: addDays(weekStart, 7), filter })}
          className={arrow}
        >
          ›
        </Link>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const d = parseDate(day);
          const isSelected = day === selectedDate;
          const isToday = day === today;
          const count = counts[day] ?? 0;

          const state = isSelected
            ? "bg-brand border-brand text-white"
            : isToday
            ? "bg-brand-light border-brand text-brand"
            : "bg-white border-gray-200 text-gray-600 hover:border-brand";

          return (
            <Link
              key={day}
              href={buildTodosHref({ date: day, week: weekStart, filter })}
              className={`flex flex-col items-center rounded-lg border py-1.5 transition-colors ${state}`}
            >
              <span className="text-[11px]">{DAY_NAMES[d.getDay()]}</span>
              <span className="text-sm font-semibold">{d.getDate()}</span>
              <span
                className={`mt-0.5 min-h-[14px] text-[10px] ${
                  count === 0
                    ? "opacity-0"
                    : isSelected
                    ? "text-white"
                    : "text-brand"
                }`}
              >
                {count > 0 ? `${count}개` : ""}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
