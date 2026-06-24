"""
Todo CRUD API (FastAPI + SQLAlchemy + SQLite)

2차 과제(localStorage 기반)에서 백엔드로 넘어온 책임:
- 데이터 저장 (SQLite)
- CRUD 로직 (생성/조회/수정/삭제)
- 필터링(전체/진행중/완료) · 검색 (도전 미션)

Todo 데이터 형태는 2차 과제와 동일하게 맞춤: { id, text, completed, date }
"""

import os
from datetime import date as date_cls
from typing import Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict
from sqlalchemy import Boolean, Column, Integer, String, create_engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

# ──────────────────────────────────────────────────────────────
# 환경변수 / DB 설정
# ──────────────────────────────────────────────────────────────
load_dotenv(".env.local")
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todos.db")

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# ──────────────────────────────────────────────────────────────
# DB 모델 (테이블 구조)
# ──────────────────────────────────────────────────────────────
class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, nullable=False)
    completed = Column(Boolean, nullable=False, default=False)
    date = Column(String, nullable=False, index=True)  # "YYYY-MM-DD"


Base.metadata.create_all(bind=engine)


# ──────────────────────────────────────────────────────────────
# Pydantic 스키마 (요청/응답 데이터 구조)
# ──────────────────────────────────────────────────────────────
class TodoCreate(BaseModel):
    text: str
    # 안 보내면 오늘 날짜로 기본 설정 → 프론트는 단순하게 시작 가능
    date: Optional[str] = None


class TodoUpdate(BaseModel):
    # 부분 수정 허용: 보낸 필드만 반영
    text: Optional[str] = None
    completed: Optional[bool] = None
    date: Optional[str] = None


class TodoOut(BaseModel):
    id: int
    text: str
    completed: bool
    date: str

    model_config = ConfigDict(from_attributes=True)


# ──────────────────────────────────────────────────────────────
# FastAPI 앱 + CORS
# ──────────────────────────────────────────────────────────────
app = FastAPI(title="Todo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ──────────────────────────────────────────────────────────────
# DB 세션 의존성
# ──────────────────────────────────────────────────────────────
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ──────────────────────────────────────────────────────────────
# 엔드포인트
# ──────────────────────────────────────────────────────────────
@app.get("/")
def root():
    return {"message": "Todo API is running"}


@app.get("/todos", response_model=list[TodoOut])
def list_todos(
    db: Session = Depends(get_db),
    filter: Optional[str] = Query(None, description="all | active | completed"),
    search: Optional[str] = Query(None, description="text 검색 키워드"),
    date: Optional[str] = Query(None, description="해당 날짜(YYYY-MM-DD)만 조회"),
):
    """전체 Todo 목록 조회 (+ 필터 / 검색 / 날짜 — 모두 서버에서 처리)"""
    query = db.query(Todo)

    if date:
        query = query.filter(Todo.date == date)

    if filter == "active":
        query = query.filter(Todo.completed.is_(False))
    elif filter == "completed":
        query = query.filter(Todo.completed.is_(True))

    if search:
        query = query.filter(Todo.text.contains(search))

    return query.order_by(Todo.id).all()


@app.post("/todos", response_model=TodoOut, status_code=201)
def create_todo(payload: TodoCreate, db: Session = Depends(get_db)):
    """새 Todo 생성"""
    text = payload.text.strip()
    if not text:
        raise HTTPException(status_code=422, detail="text는 비어 있을 수 없습니다.")

    todo = Todo(
        text=text,
        completed=False,
        date=payload.date or date_cls.today().isoformat(),
    )
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo


@app.get("/todos/{todo_id}", response_model=TodoOut)
def get_todo(todo_id: int, db: Session = Depends(get_db)):
    """단일 Todo 조회 (수정 페이지에서 사용)"""
    todo = db.get(Todo, todo_id)
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo를 찾을 수 없습니다.")
    return todo


@app.put("/todos/{todo_id}", response_model=TodoOut)
def update_todo(todo_id: int, payload: TodoUpdate, db: Session = Depends(get_db)):
    """Todo 수정 (text / completed / date 부분 수정)"""
    todo = db.get(Todo, todo_id)
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo를 찾을 수 없습니다.")

    if payload.text is not None:
        text = payload.text.strip()
        if not text:
            raise HTTPException(status_code=422, detail="text는 비어 있을 수 없습니다.")
        todo.text = text
    if payload.completed is not None:
        todo.completed = payload.completed
    if payload.date is not None:
        todo.date = payload.date

    db.commit()
    db.refresh(todo)
    return todo


@app.delete("/todos/{todo_id}", status_code=204)
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    """Todo 삭제"""
    todo = db.get(Todo, todo_id)
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo를 찾을 수 없습니다.")
    db.delete(todo)
    db.commit()
    return None
