import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { todayString, addDays, startOfWeek } from "../utils/date";
import DateNavigator from "./DateNavigator";
import WeekView from "./WeekView";
import TodoInput from "./TodoInput";
import FilterTabs from "./FilterTabs";
import TodoList from "./TodoList";

export default function TodoApp() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");
  // 선택 날짜와 주간 뷰 시작일은 새로고침 후에도 유지되도록 localStorage에 보관합니다.
  const [selectedDate, setSelectedDate] = useLocalStorage(
    "selectedDate",
    todayString()
  );
  const [weekStartDate, setWeekStartDate] = useLocalStorage(
    "weekStartDate",
    startOfWeek(todayString())
  );

  function addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      date: selectedDate, // 지금 보고 있는 날짜에 소속
    };
    setTodos((prev) => [...prev, newTodo]);
  }

  function toggleComplete(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function saveEdit(id, text) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // 일간 뷰의 이전/다음: 선택 날짜를 옮기고, 주간 뷰도 그 날짜가 속한 주로 맞춰줍니다.
  function changeDate(offset) {
    const next = addDays(selectedDate, offset);
    setSelectedDate(next);
    setWeekStartDate(startOfWeek(next));
  }

  // 주간 뷰에서 날짜 클릭 → 일간 뷰의 선택 날짜와 연결
  function selectDate(dateString) {
    setSelectedDate(dateString);
  }

  // 주간 뷰의 이전/다음 주차 (선택 날짜는 그대로 두고 주만 둘러봅니다)
  function changeWeek(offset) {
    setWeekStartDate((prev) => addDays(prev, offset * 7));
  }

  // 날짜 + 필터로 걸러낸 파생 목록 (별도 state로 두지 않고 렌더 때 계산)
  const visibleTodos = todos
    .filter((todo) => todo.date === selectedDate)
    .filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    });

  const emptyMessage =
    filter === "active"
      ? "진행 중인 할 일이 없습니다."
      : filter === "completed"
      ? "완료된 할 일이 없습니다."
      : "이 날짜에 할 일이 없습니다. 새로운 할 일을 추가해보세요!";

  return (
    <main className="w-full max-w-[480px] mx-auto my-10 bg-white rounded-2xl p-7 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <h1 className="text-[22px] font-bold text-brand mb-5">할 일 목록</h1>

      <DateNavigator
        selectedDate={selectedDate}
        onPrev={() => changeDate(-1)}
        onNext={() => changeDate(1)}
      />
      <WeekView
        weekStartDate={weekStartDate}
        selectedDate={selectedDate}
        todos={todos}
        onSelectDate={selectDate}
        onPrevWeek={() => changeWeek(-1)}
        onNextWeek={() => changeWeek(1)}
      />
      <TodoInput onAdd={addTodo} />
      <FilterTabs filter={filter} onChange={setFilter} />
      <TodoList
        todos={visibleTodos}
        emptyMessage={emptyMessage}
        onToggle={toggleComplete}
        onDelete={deleteTodo}
        onSave={saveEdit}
      />
    </main>
  );
}