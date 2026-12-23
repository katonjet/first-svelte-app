import * as db from "#lib/server/databasev2.ts";
import type { RequestEvent } from "@sveltejs/kit";

export async function POST({ request, cookies }: RequestEvent) {
    const { description } = await request.json()

    const userid = cookies.get('userid')

    //contains { id } or undefined
    const todoItem = await db.createTodo({ userid, description })
    
    return Response.json(todoItem, { status: 201 })
}