// 2차 과제(hw_02)의 날짜 유틸을 TypeScript로 옮김.
// 서버 컴포넌트에서 사용 (서버=사용자 PC라 로컬 시간 = KST).

// Date → "YYYY-MM-DD" (로컬 시간 기준)
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// "YYYY-MM-DD" → Date (로컬 자정)
export function parseDate(dateString: string): Date {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];

// "YYYY-MM-DD" → "2026년 6월 1일 (월)"
export function formatDateLabel(dateString: string): string {
  const date = parseDate(dateString);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${
    DAY_NAMES[date.getDay()]
  })`;
}

// "YYYY-MM-DD" → 그 주의 일요일("YYYY-MM-DD") (주는 일요일 시작)
export function startOfWeek(dateString: string): string {
  const date = parseDate(dateString);
  date.setDate(date.getDate() - date.getDay());
  return formatDate(date);
}

// 주 시작일 → 그 주 7일 [일 ... 토]
export function getWeekDays(weekStartDate: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(weekStartDate, i));
}

// 기준 날짜에서 offset일 이동
export function addDays(dateString: string, offset: number): string {
  const date = parseDate(dateString);
  date.setDate(date.getDate() + offset);
  return formatDate(date);
}

// 오늘 날짜 문자열
export function todayString(): string {
  return formatDate(new Date());
}

// 목록 페이지 링크 생성: 현재 날짜·주·필터를 URL로 유지
export function buildTodosHref(opts: {
  date: string;
  week: string;
  filter?: string;
}): string {
  const sp = new URLSearchParams();
  sp.set("date", opts.date);
  sp.set("week", opts.week);
  if (opts.filter && opts.filter !== "all") sp.set("filter", opts.filter);
  return `/todos?${sp.toString()}`;
}
