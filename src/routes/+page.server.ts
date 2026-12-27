//to simulate page load delay
export async function load() {
    return new Promise((fulfil) => {setTimeout(fulfil, 1000)})
}