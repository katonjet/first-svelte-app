import * as database from '#lib/server/databasev2.ts';

export function load({ cookies }) {
	let userid = cookies.get('userid');

	if (!userid) {
		userid = crypto.randomUUID();
		cookies.set('userid', userid);
	}

	return {
		todos: database.getTodos(userid)
	};
}
