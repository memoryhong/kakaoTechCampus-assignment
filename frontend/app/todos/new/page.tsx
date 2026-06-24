import { todayString } from "../../lib/date";
import NewTodoForm from "./NewTodoForm";

// Server Component: URL의 ?date= 를 읽어 어떤 날짜에 추가할지 결정 → Client 폼에 넘김
export default async function NewTodoPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const sp = await searchParams;
  const date = sp.date ?? todayString();

  return <NewTodoForm date={date} />;
}
