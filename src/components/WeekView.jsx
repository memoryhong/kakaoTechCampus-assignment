import { getWeekDays, parseDate, todayString, DAY_NAMES } from "../utils/date";

// 주간 뷰: 한 주의 날짜를 한 줄로 보여주고, 날짜를 누르면 일간 뷰의 선택 날짜와 연결됩니다.
export default function WeekView({
  weekStartDate,
  selectedDate,
  todos,
  onSelectDate,
  onPrevWeek,
  onNextWeek,
}) {
  const days = getWeekDays(weekStartDate);
  const today = todayString();

  // 날짜별 Todo 개수 (해당 날짜 소속 Todo의 수)
  const countFor = (dateString) =>
    todos.filter((todo) => todo.date === dateString).length;

  // 주 범위 라벨: "6월 1일 - 6월 7일"
  const first = parseDate(days[0]);
  const last = parseDate(days[6]);
  const rangeLabel = `${first.getMonth() + 1}월 ${first.getDate()}일 - ${last.getMonth() + 1}월 ${last.getDate()}일`;

  const arrowClass =
    "w-8 h-8 border border-gray-300 bg-white rounded-lg text-base text-brand " +
    "hover:bg-brand hover:text-white hover:border-brand";

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <button onClick={onPrevWeek} className={arrowClass}>‹</button>
        <span className="text-sm font-semibold text-gray-600">{rangeLabel}</span>
        <button onClick={onNextWeek} className={arrowClass}>›</button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((dateString) => {
          const dayNum = parseDate(dateString).getDate();
          const dow = parseDate(dateString).getDay();
          const isSelected = dateString === selectedDate;
          const isToday = dateString === today;
          const count = countFor(dateString);

          const base =
            "flex flex-col items-center py-1.5 rounded-lg border cursor-pointer transition-colors";
          const stateClass = isSelected
            ? "bg-brand border-brand text-white"
            : isToday
            ? "bg-brand-light border-brand text-brand"
            : "bg-white border-gray-200 text-gray-600 hover:border-brand";

          return (
            <button
              key={dateString}
              onClick={() => onSelectDate(dateString)}
              className={base + " " + stateClass}
            >
              <span className="text-[11px]">{DAY_NAMES[dow]}</span>
              <span className="text-sm font-semibold">{dayNum}</span>
              <span
                className={
                  "mt-0.5 text-[10px] min-h-[14px] " +
                  (count === 0
                    ? "opacity-0"
                    : isSelected
                    ? "text-white"
                    : "text-brand")
                }
              >
                {count > 0 ? `${count}개` : ""}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
