// 파일 맨 위: 이 파일의 함수들은 서버에서만 실행된다는 선언
"use server";

// Todo 데이터 형태 (백엔드 모델과 동일하게 맞춤)
export type Todo = {
  id: number;
  text: string;
  completed: boolean;
  date: string;
};

// 서버에서만 쓰는 백엔드 주소 (.env.local의 BACKEND_URL)
const BACKEND_URL = process.env.BACKEND_URL;

// Todo 목록 조회 (date: 특정 날짜만, filter: all | active | completed)
// 날짜·상태 필터링 모두 FastAPI 서버에서 처리 → 쿼리 파라미터로 전달
export async function getTodos(params?: {
  date?: string;
  filter?: string;
}): Promise<Todo[]> {
  const query = new URLSearchParams();
  if (params?.date) query.set("date", params.date);
  if (params?.filter && params.filter !== "all") {
    query.set("filter", params.filter);
  }
  const qs = query.toString();

  const res = await fetch(`${BACKEND_URL}/todos${qs ? `?${qs}` : ""}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Todo 목록을 불러오지 못했습니다.");
  }

  return res.json();
}

// 단일 Todo 조회 (수정 페이지에서 기존 내용을 불러올 때 사용)
export async function getTodo(id: number): Promise<Todo> {
  const res = await fetch(`${BACKEND_URL}/todos/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Todo를 불러오지 못했습니다.");
  }

  return res.json();
}