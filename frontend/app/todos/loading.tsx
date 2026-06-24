// 데이터 로딩 중 자동으로 보여지는 화면 (Next.js 규칙: loading.tsx)
export default function Loading() {
  return (
    <main className="mx-auto my-10 w-full max-w-[480px] rounded-2xl bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <p className="py-10 text-center text-brand">불러오는 중...</p>
    </main>
  );
}
