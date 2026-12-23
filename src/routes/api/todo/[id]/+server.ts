import * as db from "#lib/server/databasev2.ts";
import { type RequestEvent } from "@sveltejs/kit";

export async function PUT({ params, request, cookies }: RequestEvent) {
    const { done } = await request.json()
    const userid = cookies.get('userid')

    await db.toggleTodo({ userid, id: params.id, done })
    return new Response(null, {status: 204})
}

export async function DELETE({ params, cookies }: RequestEvent) {
    const userid = cookies.get('userid')

    await db.deleteTodo({userid, id: params.id})
    return new Response(null, {status: 204})
}