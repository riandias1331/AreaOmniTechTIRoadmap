/** Rejeita chaves com "$" no início ou "." (evita injeção de operadores no MongoDB). */
export function hasUnsafeKeys(v: unknown, depth = 0): boolean {
  if (depth > 12) return true;
  if (Array.isArray(v)) return v.some((x) => hasUnsafeKeys(x, depth + 1));
  if (v && typeof v === 'object') {
    return Object.entries(v).some(([k, x]) => k.startsWith('$') || k.includes('.') || hasUnsafeKeys(x, depth + 1));
  }
  return false;
}
