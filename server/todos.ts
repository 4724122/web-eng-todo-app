import "server-only"
import type { Todo } from "@/lib/types";

const todos: Todo[] = [ { id: 1, title: "Reactを学ぶ", completed: true },
    { id: 2, title: "Propsを確認する", completed: false },
    { id: 3, title: "Stateを更新する", completed: false },
];

export async function getTodos(): Promise<Todo[]> {
    //await new Promise<void>((resolve) => setTimeout(resolve, 1500));
    //throw new Error("取得失敗の確認用");
    return todos;
}

export async function createTodo(title: string): Promise<Todo> {
    const todo: Todo = { id: Date.now(), title, completed: false};
    todos.push(todo);
    return todo;
}