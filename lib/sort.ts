

export function sortBy(keys: ((item: any) => string)[]) {
  return (a: any, b: any) => {
    for (const key of keys) {
      const aValue = key(a);
      const bValue = key(b);
      if (aValue < bValue) return -1;
      if (aValue > bValue) return 1;
    }
    return 0;
  }
}