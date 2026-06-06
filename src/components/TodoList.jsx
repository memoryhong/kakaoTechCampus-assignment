import TodoItem from "./TodoItem";

export default function TodoList({ todos = [], emptyMessage, onToggle, onDelete, onSave }) {
  if (todos.length === 0) {
    return <p className="text-center text-gray-400 py-8 text-sm">{emptyMessage}</p>;
  }

  return (
    <ul className="list-none flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onSave={onSave}
        />
      ))}
    </ul>
  );
}