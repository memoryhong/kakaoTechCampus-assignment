import { useState, useEffect } from "react";

// useState와 동일한 [value, setValue]를 반환하되 localStorage와 자동 동기화됩니다.
export function useLocalStorage(key, initialValue) {
  // 함수형 초기화: 최초 렌더 때 한 번만 localStorage를 읽습니다.
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });

  // value가 바뀔 때마다 저장 (추가/수정/삭제 함수마다 따로 저장하지 않음)
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}