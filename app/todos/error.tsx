"use client";

type ErrorProps = { error: Error; reset: () => void};

export default function TodoError({ reset }: ErrorProps) {
    return (
        <main>
            <h1>TODOを取得できなかった</h1>
            <p>時間をおいて再試行する。</p>
            <button onClick={() => reset ()}>再試行</button>
        </main>
    )
}