import type { Fencer, FencerFilters, FencerStatus } from "./fencers.types";

export const EMPTY_FENCER_FILTERS: FencerFilters = {
  name: "",
  gender: "",
  status: "",
};

export function filterFencers(
  records: Fencer[],
  filters: FencerFilters,
  fixedStatus?: FencerStatus,
): Fencer[] {
  const name = filters.name.trim().toLowerCase();
  const status = fixedStatus ?? filters.status;
  return records.filter(
    (fencer) =>
      fencer.name.toLowerCase().includes(name) &&
      (!filters.gender || fencer.gender === filters.gender) &&
      (!status || fencer.status === status),
  );
}

export function createFencersCsv(records: Fencer[]): string {
  const escape = (value: string) => {
    // Keep spreadsheet programs from treating text as formulas.
    const text = /^[=+@\-\t\r\n]/.test(value) ? `'${value}` : value;
    return `"${text.replace(/"/g, '""')}"`;
  };
  return [
    ["Name", "Email", "Phone", "Username", "Status"],
    ...records.map(({ name, email, phone, username, status }) => [
      name,
      email,
      phone,
      username,
      status,
    ]),
  ]
    .map((row) => row.map(escape).join(","))
    .join("\r\n");
}
