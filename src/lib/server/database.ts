export interface ITodos {
    id: string,
    description: string,
    done: boolean
}
const db = new Map<string, ITodos[]>();

export function getTodos(userid: string) {
	if (!db.get(userid)) {
		db.set(userid, [{
			id: crypto.randomUUID(),
			description: 'Learn SvelteKit',
			done: false
		}]);
	}

	return db.get(userid);
}

export function createTodo(userid: string, description: string) {
    if (description === '')
        throw new Error('todo must have a description!') //validation mechanism
    
    const todos = db.get(userid);

    if (todos?.find((todo) => todo.description === description))
        throw new Error('todos must be unique!') //validation mechanism

    if (todos) //also a validation mechanism but for TS
	    todos.push({
	    	id: crypto.randomUUID(),
	    	description,
	    	done: false
	    });
}

export function deleteTodo(userid: string, todoid: string) {
	const todos = db.get(userid);

    if (todos) { // TS validation mechanism 
        const index = todos.findIndex((todo) => todo.id === todoid);
        if (index !== -1) {
            todos.splice(index, 1);
        }
    }
}
