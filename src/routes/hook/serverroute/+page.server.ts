export async function load({fetch}) {
    const response = await fetch('/api/hook/c')

    return {
        message: await response.text()
    }
}