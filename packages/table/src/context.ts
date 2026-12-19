let tableIdSeed = 0;

export function nextTableId(prefix = 'pl-table'): string {
  tableIdSeed += 1;
  return `${prefix}-${tableIdSeed}`;
}
