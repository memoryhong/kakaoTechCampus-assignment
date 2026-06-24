import { NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL;

// 새 Todo 생성: 브라우저의 POST 요청을 받아 FastAPI로 전달
export async function POST(request: Request) {
  const body = await request.json();

  const res = await fetch(`${BACKEND_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}