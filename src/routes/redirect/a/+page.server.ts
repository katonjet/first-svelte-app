import { redirect } from "@sveltejs/kit";

export function load() {
    redirect(307, '/redirect/b') //temp redirect
    //308 - permanent redirect
    //303 - from form actions, following a successful submission
}