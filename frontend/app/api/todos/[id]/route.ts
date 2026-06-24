import { NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL;

// Todo 수정: 브라우저의 PUT 요청을 받아 FastAPI로 전달
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const res = await fetch(`${BACKEND_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

// Todo 삭제: 브라우저의 DELETE 요청을 받아 FastAPI로 전달
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const res = await fetch(`${BACKEND_URL}/todos/${id}`, {
    method: "DELETE",
  });

  // FastAPI 삭제는 204(내용 없음)로 응답하므로 그대로 204를 돌려줌
  if (res.status === 204) {
    return new NextResponse(null, { status: 204 });
  }

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
