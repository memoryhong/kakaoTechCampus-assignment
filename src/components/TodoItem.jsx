import { useState } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [error, setError] = useState("");

  function startEdit() {
    setDraft(todo.text);
    setError("");
    setIsEditing(true);
  }

  function handleSave() {
    const trimmed = draft.trim();
    if (trimmed === "") {
      setError("내용을 입력해주세요.");
      return;
    }
    onSave(todo.id, trimmed);
    setIsEditing(false);
  }

  const itemClass =
    "flex items-center gap-2.5 px-3.5 py-3 border border-gray-200 rounded-xl";

  if (isEditing) {
    return (
      <li className={itemClass}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="flex-1 px-2.5 py-2 border border-brand rounded-lg text-[15px] outline-none"
        />
        <button onClick={handleSave} className="text-[13px] text-gray-500 hover:text-brand">저장</button>
        <button onClick={() => setIsEditing(false)} className="text-[13px] text-gray-500 hover:text-brand">취소</button>
        {error && <span className="text-[13px] text-red-500">{error}</span>}
      </li>
    );
  }

  return (
    <li className={itemClass}>
      <span className={"flex-1 text-[15px] " + (todo.completed ? "line-through text-gray-400" : "")}>
        {todo.text}
      </span>
      <button onClick={() => onToggle(todo.id)} className="text-[13px] text-gray-500 hover:text-brand">
        {todo.completed ? "되돌리기" : "완료"}
      </button>
      <button onClick={startEdit} className="text-[13px] text-gray-500 hover:text-brand">수정</button>
      <button onClick={() => onDelete(todo.id)} className="text-[13px] text-gray-500 hover:text-brand">삭제</button>
    </li>
  );
}