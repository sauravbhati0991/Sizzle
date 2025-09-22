export type Fields = Record<string, unknown>;

export const parseFields = (fields: Fields): Record<string, unknown> => {
  const select: Record<string, unknown> = {};

  for (const key in fields) {
    if (key === '__typename') continue;
    const value = fields[key];
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      Object.keys(value).length === 0
    ) {
      select[key] = true;
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      select[key] = { select: parseFields(value as Fields) };
    }
  }

  return select;
};
