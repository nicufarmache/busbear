export function unique<T>(array: T[], key: (item: T) => string) {
  const unique: string[] = [];
  const result: T[] = [];
  for (const item of array) {
    const keyValue = key(item);
    if (!unique.includes(keyValue)) {
      unique.push(keyValue);
      result.push(item);
    }
  }
  return result;
}