import { formatDateLabel } from "../utils/date";

export default function DateNavigator({ selectedDate, onPrev, onNext }) {
  const arrowClass =
    "w-9 h-9 border border-gray-300 bg-white rounded-lg text-lg text-brand " +
    "hover:bg-brand hover:text-white hover:border-brand";

  return (
    <div className="flex items-center justify-between gap-2 mb-4">
      <button onClick={onPrev} className={arrowClass}>‹</button>
      <span className="text-base font-semibold">{formatDateLabel(selectedDate)}</span>
      <button onClick={onNext} className={arrowClass}>›</button>
    </div>
  );
}