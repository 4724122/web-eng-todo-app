"use client";

import { useState } from "react";

type ToggleButtonProps = {
    id: number;
    completed: boolean;
};

export function ToggleButton({ id:id, completed:initialCompleted }: ToggleButtonProps) {
    const [completed, setCompleted] = useState(initialCompleted);
    console.log(id)
    return (
    <button type="button"  onClick={() => setCompleted((current) => !current)}>
        {completed ? "完了" : "未完了"} 
    </button>
    );
}