export function generateId(prefix: string = 'id'): string {
    return `${prefix}_${Math.random().toString(36).substring(2, 10)}`
}