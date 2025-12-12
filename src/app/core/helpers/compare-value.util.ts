export const compareValue = (value1: any, value2: any, deep: number = 1): string | number | boolean => {
  if (value1 === value2) {
    return true;
  } else if (!value1 || !value2) {
    return !value1 === !value2;
  } else if (typeof value1 !== typeof value2) {
    return false;
  }

  const keys: string[] = Array.from(new Set([...Object.keys(value1), ...Object.keys(value2)])).sort();
  if (typeof value1 === 'object' && !Array.isArray(value1)) {
    for (const key of keys) {
      const comparedResult = compareValue(value1[key], value2[key], deep + 1);
      if (deep === 1 && !comparedResult) {
        return key;
      }
    }
  } else if (Array.isArray(value1) && Array.isArray(value2) && value1.length === value2.length) {
    const v1: any[] = [...value1].sort();
    const v2: any[] = [...value2].sort();
    for (const index of Object.keys(v1)) {
      const comparedResult = compareValue(v1[+index], v2[+index], deep + 1);
      if (deep === 1 && !comparedResult) {
        return index;
      }
    }
  } else {
    return value1 === value2;
  }

  return true;
};
