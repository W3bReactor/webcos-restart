export async function serverFetch(
    path: string,
    options: RequestInit = {}
) {
    return fetch(`${process.env.API_INTERNAL_URL}${path}`, {
        ...options,
    })
}