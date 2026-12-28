export async function handle({event, resolve}) {
    if (event.url.pathname === '/ping') { //new route not defined in filesystem
        return new Response('pong')
    }
    
    event.locals.answer = 42
    
    return await resolve(event /* default behavior till here */, {
        transformPageChunk: ({ html }) => html.replace(
            `<body`,
            `<body style="color: orangered"` //to match svelte theme
        )
    })
}

export async function handleFetch({ event, request, fetch }) {
    const url = new URL(request.url)
    console.log(url.pathname)
    if (url.pathname === '/api/hook/c') { //redirect via server
        console.log('route C was here!')
        return await fetch('/api/hook/d')
    } else {
        return await fetch(request/* default behavior till here */)
    }

}

export function handleError({ kind, error }){
    if (kind === 'unknown') {
        //return { message: error instanceof Error ? error.message : 'Internal Error - from server hook' } //for demo
        console.error(`An error occured: `, error)

        return {
            message: 'Do not worry, this is not your fault.', //to hide internal errors
        }
    }
}