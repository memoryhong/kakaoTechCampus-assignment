import { redirect } from "next/navigation";

// 루트(/) 접속 시 할 일 목록 페이지로 보냄
export default function Home() {
  redirect("/todos");
}
