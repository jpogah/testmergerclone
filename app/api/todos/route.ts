import { NextResponse } from "next/server";
import { todos, type Todo } from "./store";

export async function GET() {
  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const body = await request.json();
  const todo: Todo = {
    id: crypto.randomUUID(),
    title: body.title,
    completed: false,
  };
  todos.push(todo);
  return NextResponse.json(todo, { status: 201 });
}
