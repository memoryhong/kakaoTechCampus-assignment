const TABS = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

export default function FilterTabs({ filter, onChange }) {
  return (
    <div className="flex gap-1.5 mb-4">
      {TABS.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={
            "flex-1 py-2 rounded-lg text-sm border " +
            (filter === tab.value
              ? "bg-brand border-brand text-white"
              : "bg-white border-gray-300 text-gray-500 hover:border-brand")
          }
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}