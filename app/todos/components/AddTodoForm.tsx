"use client";

import { useState } from "react";
import TodosPage from "../page";
import { workAsyncStorageInstance } from "next/dist/server/app-render/work-async-storage-instance";

type AddTodoFormProps = { onAdd: (title: string) => Promise<void> };

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
    const [title, setTitle] = useState<string>("");
    const [error, setError] = useState<string>("");
    console.log("clientで実行");
    return (
        <form onSubmit={async (event) => {
            event.preventDefault();
            setError("");
            try {
                await onAdd(title);
                setTitle("");
                // TODO: titleをonAddへ渡し、完了を待つ
                // TODO: 成功したら入力を空にする
            } catch {
                setError("追加できなかった");
            }
        }}>
            <label>新しいTODO
                <input value={title} required
                  onChange={(event) => setTitle(event.target.value)} />
            </label>
            <button type="submit">追加</button>
            {error && <p>{error}</p>}
        </form>
    );
}