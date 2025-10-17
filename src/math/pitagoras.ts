export default function pitagoras(a: number, b?: number, c?: number) {
    return Math.sqrt(Math.pow(a, 2) + Math.pow(b ?? 0, 2) + Math.pow(c ?? 0, 2));
}