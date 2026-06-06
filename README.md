# Todo 앱 (React 마이그레이션)

Vanilla JS로 제작했던 Todo 앱을 React Function Component 구조로 변환한 과제입니다.
컴포넌트 단위로 UI를 분리하고, `props`와 `state`로 데이터 흐름을 관리합니다.

## 활용 스택

- **React** v18 (Function Component, Hooks)
- **Vite** v5
- **Tailwind CSS** v4 (`@tailwindcss/vite` 플러그인)
- **Web Storage API** (localStorage)

## 실행 방법

```bash
npm install     # 의존성 설치
npm run dev     # 개발 서버 실행 → http://localhost:5173
npm run build   # 프로덕션 빌드
```

## 구현한 기능

### 기본 미션

- **Todo CRUD** — 입력창과 추가 버튼으로 Todo를 생성하고, 각 항목을 수정 · 완료 · 삭제할 수 있습니다. 빈 입력값은 안내 메시지를 띄우며 추가되지 않고, 완료된 항목은 취소선으로 구분됩니다. 수정은 `prompt()` 대신 인라인 입력창(`isEditing` 상태)으로 처리합니다.
- **상태별 필터링** — 전체 / 진행 중 / 완료 탭으로 원하는 Todo만 볼 수 있습니다. 선택된 탭은 시각적으로 강조되며, 탭을 전환한 뒤 새 Todo를 추가해도 필터가 유지됩니다.
- **일간 뷰** — 선택된 날짜와 이전 / 다음 이동 버튼을 제공합니다. Todo는 생성 시점의 선택 날짜에 소속되며, 날짜를 옮기면 해당 날짜의 Todo만 표시됩니다.
- **로컬 스토리지 연동** — `useLocalStorage` 훅 안의 `useEffect`가 `todos`가 바뀔 때마다 자동으로 저장하고, 함수형 초기화로 최초 렌더 시 한 번만 데이터를 불러옵니다. 새로고침 후에도 데이터가 유지됩니다.

### 도전 미션

- **주간 뷰** — 한 주의 날짜를 한 줄로 표시하고, 날짜를 클릭하면 일간 뷰의 선택 날짜와 연결됩니다. 이전 / 다음 주차 버튼으로 주를 이동할 수 있고, 각 날짜 아래에 해당 날짜의 Todo 개수가 표시됩니다. 오늘 날짜와 선택된 날짜는 각각 다른 스타일로 구분되며, 주간 뷰 시작일(`weekStartDate`)은 localStorage에 저장되어 새로고침 후에도 유지됩니다.

## 파일 구조

```
src/
├── App.jsx                  # 루트 컴포넌트
├── main.jsx                 # 진입점
├── index.css                # Tailwind import + 테마 변수
├── components/
│   ├── TodoApp.jsx          # 상태(todos/filter/날짜) 관리 + 전체 조립
│   ├── DateNavigator.jsx    # 일간 뷰 날짜 이동
│   ├── WeekView.jsx         # 주간 뷰 (도전 미션)
│   ├── TodoInput.jsx        # Todo 입력/추가
│   ├── FilterTabs.jsx       # 전체/진행중/완료 필터 탭
│   ├── TodoList.jsx         # 목록 렌더링 + 빈 상태 처리
│   └── TodoItem.jsx         # 개별 항목 (수정/완료/삭제)
├── hooks/
│   └── useLocalStorage.js   # state ↔ localStorage 자동 동기화 훅
└── utils/
    └── date.js              # 날짜 포맷/이동/주 계산 유틸
```

## 상태 설계 요약

| 상태 | 위치 | 설명 |
| --- | --- | --- |
| `todos` | TodoApp | 전체 Todo 배열, localStorage 동기화 |
| `filter` | TodoApp | 전체 / 진행 중 / 완료 |
| `selectedDate` | TodoApp | 일간 · 주간 뷰가 공유하는 선택 날짜 |
| `weekStartDate` | TodoApp | 주간 뷰가 표시하는 주의 시작일 |
| `isEditing` / `draft` | TodoItem | 인라인 수정 UI 전환 |

날짜는 `toISOString()`의 UTC 기준 하루 밀림 문제를 피하기 위해 로컬 시간 기준 `YYYY-MM-DD` 문자열로 저장합니다.
