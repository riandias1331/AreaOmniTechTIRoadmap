// union types
function sun(a: number, b: number): number {
    return a + b;
}
const sun2 = (age3: string, number3: number): string => {
    return `${age3}, ${number3}`;
}

function union (types: number | string): number | string {
    return types;
}