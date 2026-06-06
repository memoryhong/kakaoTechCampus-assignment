// Date → "YYYY-MM-DD" (로컬 시간 기준)
// 원본은 toISOString()을 썼지만 UTC 기준이라 한국 새벽에 날짜가 하루 밀립니다.
// 로컬 연/월/일을 직접 조립해서 그 문제를 없앴습니다.
export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// "YYYY-MM-DD" → Date (로컬 자정). new Date("YYYY-MM-DD")는 UTC라 피합니다.
export function parseDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// "YYYY-MM-DD" → "2026년 6월 1일 (월)"
export const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];
export function formatDateLabel(dateString) {
  const date = parseDate(dateString);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${DAY_NAMES[date.getDay()]})`;
}

// "YYYY-MM-DD" → 그 주의 일요일("YYYY-MM-DD"). 주는 일요일 시작 기준입니다.
export function startOfWeek(dateString) {
  const date = parseDate(dateString);
  date.setDate(date.getDate() - date.getDay()); // getDay(): 0=일 ~ 6=토
  return formatDate(date);
}

// 주 시작일 → 그 주 7일의 날짜 문자열 배열 [일, 월, ... 토]
export function getWeekDays(weekStartDate) {
  return Array.from({ length: 7 }, (_, i) => addDays(weekStartDate, i));
}

// 기준 날짜에서 offset일 이동한 날짜 문자열
export function addDays(dateString, offset) {
  const date = parseDate(dateString);
  date.setDate(date.getDate() + offset);
  return formatDate(date);
}

// 오늘 날짜 문자열
export function todayString() {
  return formatDate(new Date());
}