import * as db from '#lib/server/database.js';
import { type RequestEvent, fail } from '@sveltejs/kit'

export interface ITodosResponse {
    todos: db.ITodos[] | undefined
}

export function load({ cookies }: RequestEvent): ITodosResponse {
	let id = cookies.get('userid');

	if (!id) {
		id = crypto.randomUUID();
		cookies.set('userid', id);
	}

	return {
		todos: db.getTodos(id)
	};
}

//delay for one second - to simulate slow connection
const SlowResponse = async () => await new Promise((fulfill) => setTimeout(fulfill, 1000))

export const actions = {
    create: async ({ cookies, request }: RequestEvent) => {
        await SlowResponse()
        
        const data = await request.formData()
        const userid = cookies.get('userid') as string
        const description = data.get('description') as string
        
        try {
            db.createTodo(userid, description)
        } catch (error: unknown) {
            return fail(422, {
                description: data.get(description),
                error: (error instanceof Error) ? error.message : 'DEFINED: cannot add todo item'
            })
        }
    },
    delete: async ({ cookies, request }: RequestEvent) => {
        await SlowResponse()

        const data = await request.formData()
        const userid = cookies.get('userid') as string

        db.deleteTodo(userid, data.get('id') as string)
    }
}
