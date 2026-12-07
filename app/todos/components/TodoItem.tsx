import type { Todo } from "@/lib/types";
import { ToggleButton } from "./ToggleButton"

type TodoItemProps = {
    todo: Todo;
};

export function TodoItem({ todo }: TodoItemProps) {
    return (
        <li>
           <strong>{todo.title}</strong>
           <ToggleButton id={todo.id} completed={todo.completed} />
        </li>
    )
}