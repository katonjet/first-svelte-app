export function handleError({ kind, error }){
    if (kind === 'unknown') {
        return { message: error instanceof Error ? error.message : 'Internal Error - from client hook' } // becomes page.error in +error.svelte
    }
}