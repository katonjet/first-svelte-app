export function GET() {
    const number = Math.floor(Math.random() * 6) + 1

    //hard way
    /*return new Response(number.toString(), {
        headers: {'content-type': 'application/json'}
    })*/

    //easy way
    return Response.json(number)
}