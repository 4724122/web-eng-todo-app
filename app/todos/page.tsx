import { connection } from "next/server";
import { getTodos } from "@/server/todos";
import { AddTodoForm } from "./components/AddTodoForm";
import { TodoList } from "./components/TodoList";

export default async function TodoPage() {
    console.log("サーバで一覧を組み立てる");
    await connection();
    const todos = await getTodos();
    return (
        <main>
            <h1>TODO</h1>
            <AddTodoForm />
            {todos.length === 0 ? <p>登録されているTODOはない。</p> : <TodoList todos={todos}/>}
        </main>
    );
}