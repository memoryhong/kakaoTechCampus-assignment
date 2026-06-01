// ===============================
// 1) 상태(데이터) 정의
// ===============================
// todos: 모든 할 일을 담는 배열입니다. (각 할 일은 date 필드도 가집니다)
let todos = [];

// 현재 수정 중인 Todo의 id. 수정 중인 항목이 없으면 null입니다.
let editingId = null;

// 현재 선택된 필터. "all"(전체) / "active"(진행 중) / "completed"(완료)
let currentFilter = "all";

// ===============================
// 2) 날짜 도우미 함수
// ===============================
// Date 객체를 "YYYY-MM-DD" 문자열로 바꿉니다.
// 과제 트러블슈팅 문서에서 안내한 toISOString() 방식을 사용합니다.
function formatDate(date) {
  return date.toISOString().split("T")[0]; // "2026-06-01T00:00:00.000Z" → "2026-06-01"
}

// "YYYY-MM-DD" 문자열을 다시 Date 객체로 바꿉니다.
function parseDate(dateString) {
  return new Date(dateString); // ISO 날짜 문자열은 자동으로 Date 객체로 변환됩니다.
}

// "YYYY-MM-DD" 문자열을 "2026년 6월 1일 (월)" 형태로 보기 좋게 바꿉니다.
function formatDateLabel(dateString) {
  const date = parseDate(dateString);
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  const dayName = dayNames[date.getDay()];
  return date.getFullYear() + "년 " + (date.getMonth() + 1) + "월 " +
         date.getDate() + "일 (" + dayName + ")";
}

// 주어진 날짜가 속한 "주의 월요일" Date 객체를 반환합니다.
function getMonday(dateString) {
  const date = parseDate(dateString);
  const day = date.getDay(); // 0(일) ~ 6(토)
  // 월요일을 주의 시작으로 맞춥니다. 일요일(0)이면 6일 전, 그 외엔 (1 - 요일)만큼 이동.
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  return date;
}

// 선택된 날짜가 속한 주의 월~일 7개 날짜 문자열 배열을 반환합니다.
function getWeekDates(dateString) {
  const monday = getMonday(dateString);
  const week = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i); // 월요일부터 하루씩 더함
    week.push(formatDate(d));
  }
  return week;
}

// 특정 날짜에 속한 할 일의 개수를 셉니다.
function countTodosByDate(dateString) {
  return todos.filter((todo) => todo.date === dateString).length;
}

// 현재 선택된 날짜. 처음엔 오늘 날짜로 시작합니다.
let selectedDate = formatDate(new Date());

// ===============================
// 3) 로컬스토리지 저장 / 불러오기
// ===============================
const STORAGE_KEY = "todos";

// todos 배열을 로컬스토리지에 저장합니다. (배열 → JSON 문자열)
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// 로컬스토리지에서 데이터를 불러와 todos에 넣습니다. (JSON 문자열 → 배열)
function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  todos = JSON.parse(saved) || []; // 저장된 게 없으면 빈 배열로 시작
}

// ===============================
// 4) DOM 요소 가져오기
// ===============================
const todoInput = document.getElementById("todo-input");
const addButton = document.getElementById("add-button");
const todoList = document.getElementById("todo-list");
const message = document.getElementById("message");
const filterTabs = document.querySelectorAll(".filter-tab");

// 날짜 이동 관련 요소
const currentDateEl = document.getElementById("current-date");
const prevDayBtn = document.getElementById("prev-day");
const nextDayBtn = document.getElementById("next-day");

// 주간 뷰 관련 요소
const weekGrid = document.getElementById("week-grid");
const weekLabel = document.getElementById("week-label");
const prevWeekBtn = document.getElementById("prev-week");
const nextWeekBtn = document.getElementById("next-week");

// ===============================
// 5) 현재 조건에 맞는 할 일만 골라내기
// ===============================
function getFilteredTodos() {
  // (1) 선택된 날짜의 할 일만 남깁니다.
  let result = todos.filter((todo) => todo.date === selectedDate);

  // (2) 상태 필터를 추가로 적용합니다.
  if (currentFilter === "active") {
    result = result.filter((todo) => !todo.completed);
  } else if (currentFilter === "completed") {
    result = result.filter((todo) => todo.completed);
  }

  return result;
}

function getEmptyMessage() {
  if (currentFilter === "active") return "진행 중인 할 일이 없습니다.";
  if (currentFilter === "completed") return "완료된 할 일이 없습니다.";
  return "이 날짜에 할 일이 없습니다. 새로운 할 일을 추가해보세요!";
}

// ===============================
// 6) 주간 뷰 그리기
// ===============================
function renderWeek() {
  const weekDates = getWeekDates(selectedDate); // 이번 주 월~일 날짜들
  const today = formatDate(new Date()); // 오늘 날짜 (강조용)
  const dayNames = ["월", "화", "수", "목", "금", "토", "일"]; // 월요일 시작

  // 주 범위 라벨 (예: "6월 1일 ~ 6월 7일")
  const start = parseDate(weekDates[0]);
  const end = parseDate(weekDates[6]);
  weekLabel.textContent =
    (start.getMonth() + 1) + "월 " + start.getDate() + "일 ~ " +
    (end.getMonth() + 1) + "월 " + end.getDate() + "일";

  // 기존 칸을 비우고 7개를 다시 만듭니다.
  weekGrid.innerHTML = "";

  weekDates.forEach((dateStr, index) => {
    const date = parseDate(dateStr);

    const cell = document.createElement("button");
    cell.className = "day-cell";
    if (dateStr === selectedDate) cell.classList.add("selected"); // 선택된 날
    if (dateStr === today) cell.classList.add("today"); // 오늘

    // 요일 (월~일)
    const nameEl = document.createElement("span");
    nameEl.className = "day-name";
    nameEl.textContent = dayNames[index];

    // 날짜 숫자
    const numberEl = document.createElement("span");
    numberEl.className = "day-number";
    numberEl.textContent = date.getDate();

    // 그 날짜의 할 일 개수 (0이면 빈 문자열 → CSS에서 배경 숨김)
    const countEl = document.createElement("span");
    countEl.className = "day-count";
    const count = countTodosByDate(dateStr);
    countEl.textContent = count > 0 ? count : "";

    cell.append(nameEl, numberEl, countEl);

    // 날짜를 클릭하면 그 날짜를 선택합니다.
    cell.addEventListener("click", () => selectDate(dateStr));

    weekGrid.appendChild(cell);
  });
}

// ===============================
// 7) 화면 그리기 (상태 → 화면)
// ===============================
function renderTodos() {
  // (1) 선택된 날짜 표시
  currentDateEl.textContent = formatDateLabel(selectedDate);

  // (2) 주간 뷰 갱신
  renderWeek();

  // (3) 필터 탭 active 표시
  filterTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === currentFilter);
  });

  // (4) 목록 비우기
  todoList.innerHTML = "";

  // (5) 현재 조건(날짜+필터)에 맞는 할 일 가져오기
  const visibleTodos = getFilteredTodos();

  // (6) 없으면 빈 상태 안내
  if (visibleTodos.length === 0) {
    todoList.innerHTML = '<li class="empty">' + getEmptyMessage() + "</li>";
    return;
  }

  // (7) 걸러진 목록을 하나씩 그리기
  visibleTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    if (todo.completed) {
      li.classList.add("completed");
    }

    if (editingId === todo.id) {
      li.appendChild(createEditView(todo));
    } else {
      li.appendChild(createNormalView(todo));
    }

    todoList.appendChild(li);
  });
}

// 평소 모습: 텍스트 + 완료/수정/삭제 버튼
function createNormalView(todo) {
  const fragment = document.createDocumentFragment();

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = todo.text;

  const completeBtn = document.createElement("button");
  completeBtn.textContent = todo.completed ? "되돌리기" : "완료";
  completeBtn.addEventListener("click", () => toggleComplete(todo.id));

  const editBtn = document.createElement("button");
  editBtn.textContent = "수정";
  editBtn.addEventListener("click", () => startEdit(todo.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "삭제";
  deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

  fragment.append(span, completeBtn, editBtn, deleteBtn);
  return fragment;
}

// 수정 모습: input + 저장/취소 버튼
function createEditView(todo) {
  const fragment = document.createDocumentFragment();

  const input = document.createElement("input");
  input.className = "edit-input";
  input.value = todo.text;

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "저장";
  saveBtn.addEventListener("click", () => saveEdit(todo.id, input.value));

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "취소";
  cancelBtn.addEventListener("click", () => {
    editingId = null;
    renderTodos();
  });

  fragment.append(input, saveBtn, cancelBtn);
  return fragment;
}

// ===============================
// 8) 기능(데이터 변경) 함수들
// ===============================
// 데이터를 바꾼 함수는 모두 끝에서 saveTodos()로 저장하고 renderTodos()로 화면을 갱신합니다.

// 새 할 일 추가 (Create)
function addTodo() {
  const text = todoInput.value.trim();

  if (text === "") {
    message.textContent = "할 일을 입력해주세요.";
    return;
  }

  todos.push({
    id: Date.now(),
    text: text,
    completed: false,
    date: selectedDate, // 지금 보고 있는 날짜에 소속시킴
  });

  todoInput.value = "";
  message.textContent = "";
  saveTodos();
  renderTodos();
}

// 완료 / 미완료 토글 (Update)
function toggleComplete(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  renderTodos();
}

// 수정 시작 (데이터 변경이 아니므로 저장하지 않습니다)
function startEdit(id) {
  editingId = id;
  renderTodos();
}

// 수정 저장 (Update)
function saveEdit(id, newText) {
  const text = newText.trim();
  if (text === "") {
    message.textContent = "내용을 입력해주세요.";
    return;
  }

  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, text: text } : todo
  );
  editingId = null;
  message.textContent = "";
  saveTodos();
  renderTodos();
}

// 삭제 (Delete)
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

// 특정 날짜를 선택합니다. (주간 뷰에서 날짜 클릭 시 사용)
function selectDate(dateString) {
  selectedDate = dateString;
  editingId = null;
  renderTodos();
}

// 선택된 날짜를 offset일 만큼 이동합니다. (-1: 이전 날, +1: 다음 날)
// (보기만 바꾸는 동작이라 데이터를 저장하지 않습니다)
function changeDate(offset) {
  const date = parseDate(selectedDate);
  date.setDate(date.getDate() + offset);
  selectedDate = formatDate(date);
  editingId = null;
  renderTodos();
}

// ===============================
// 9) 이벤트 연결
// ===============================
addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", (event) => {
  // 한글 등 조합 중인 입력일 때는 Enter를 무시합니다.
  if (event.isComposing) return;
  if (event.key === "Enter") {
    addTodo();
  }
});

// 필터 탭 클릭
filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentFilter = tab.dataset.filter;
    renderTodos();
  });
});

// 날짜 이동 버튼 (하루 단위)
prevDayBtn.addEventListener("click", () => changeDate(-1));
nextDayBtn.addEventListener("click", () => changeDate(1));

// 주 이동 버튼 (7일 단위) — 한 주 전/후로 이동
prevWeekBtn.addEventListener("click", () => changeDate(-7));
nextWeekBtn.addEventListener("click", () => changeDate(7));

// ===============================
// 10) 시작 시: 저장된 데이터 불러온 뒤 화면 그리기
// ===============================
loadTodos();
renderTodos();