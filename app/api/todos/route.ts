import { createTodo, getTodos } from "@/server/todos";

export async function GET() {
    return Response.json(await getTodos());
}

export async function POST(request: Request) {
    const body: { title: string } = await request.json();
    const todo = await createTodo(body.title);
    return Response.json(todo, { status: 201 });
}