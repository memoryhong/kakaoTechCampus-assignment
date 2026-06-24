"use client";

import { useEffect } from "react";

// 렌더링 중 에러가 나면 자동으로 보여지는 화면 (Next.js 규칙: error.tsx)
// error.tsx는 반드시 Client Component여야 한다.
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  // 어떤 에러였는지 콘솔에 기록 (디버깅용)
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto my-10 w-full max-w-[480px] rounded-2xl bg-white p-7 text-center shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <h2 className="mb-2 text-lg font-bold text-brand">문제가 발생했어요</h2>
      <p className="mb-5 text-sm text-gray-500">
        데이터를 불러오지 못했습니다. 백엔드 서버가 켜져 있는지 확인해주세요.
      </p>
      <button
        onClick={reset}
        className="rounded-xl bg-brand px-4 py-2 text-white hover:bg-brand-dark"
      >
        다시 시도
      </button>
    </main>
  );
}
