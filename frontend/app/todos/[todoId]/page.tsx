import { getTodo } from "../../actions";
import EditTodoForm from "./EditTodoForm";

// Server Component: 기존 Todo 데이터를 서버에서 불러와 Client 폼에 넘겨준다.
export default async function EditTodoPage({
  params,
}: {
  params: Promise<{ todoId: string }>;
}) {
  const { todoId } = await params;
  const todo = await getTodo(Number(todoId));

  return <EditTodoForm todo={todo} />;
}
