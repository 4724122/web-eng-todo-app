"use client";

import { useEffect, useState } from "react";
import type { Todo } from "@/lib/types";
import { AddTodoForm } from "./components/AddTodoForm";
import { TodoList } from "./components/TodoList";
import { responseCookiesToRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error,setError] = useState<string>("");
  useEffect(() => {
    async function loadTodos(): Promise<void> {
      try {
        const response = await fetch("/api/todos", { cache: "no-store" });
        if (!response.ok) throw new Error("一覧取得に失敗した");
        const data: Todo[] = await response.json();
        setTodos(data);
      } catch {
        setError("一覧を取得できなかった");
      } finally {
        setLoading(false);
      }
    }
    loadTodos();
  }, []);
  async function addTodo(title: string): Promise<void> {
    const response = await fetch("/api/todos", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error("追加に失敗した");
    const todo: Todo = await response.json();
    setTodos((current) => [...current, todo]);
  }
  return (
    <main>
      <h1>TODO</h1>
      {loading ? <p>TODOを読み込み中...</p> : error ? <p>{error}</p> : (
        <>
          <AddTodoForm onAdd={addTodo}/>
          {todos.length === 0
            ? <p>登録されているTODOはない。</p>
            : <TodoList todos={todos} />}
        </>
      )}
    </main>
  );
}