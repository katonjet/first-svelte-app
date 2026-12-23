
export interface IDatabaseParams {
    userid?: string,
    id?: string,
    description?: string,
    done?: boolean,
}

export interface ITodos {
    id: string,
    description: string,
    done: boolean
}


const database = new Map<string, Map<string, ITodos>>();

export function getTodos(userid: string) {
	if (!database.has(userid)) {
		createTodo({ userid, description: 'Learn about API routes' });
	}

	return database.get(userid);
}

export async function createTodo({ userid, description }: IDatabaseParams) {
    if (!userid || !description) return

	if (!database.has(userid)) {
		database.set(userid, new Map<string, ITodos>());
	}

	const todos = database.get(userid);

	const id = crypto.randomUUID();
    if (todos)
	todos.set(id, {
		description,
		id,
		done: false
	})

	return {
		id
	};
}

export async function toggleTodo({ userid, id, done }: IDatabaseParams) {
    if (
		!userid ||
		!id ||
		//to preserve boolean data, else this will always be TRUE which defeats the whole purpose of a toggle
		(typeof done)!=='boolean'
	) return

	const todos = database.get(userid);
	const todoItem = todos?.get(id);

    if (todoItem)
		todoItem.done = done
}

export async function deleteTodo({ userid, id }: IDatabaseParams) {
    if (!userid || !id) return

	const todos = database.get(userid);

	if (todos)
		todos.delete(id);
}
