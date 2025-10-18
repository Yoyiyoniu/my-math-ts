export default function pitagoras(a: number, b?: number, c?: number) {
    return Math.sqrt(a ** 2 + (b ?? 0) ** 2 + (c ?? 0) ** 2);
}