import { validateTournament } from "./domain";
import { INITIAL_STATIC_TOURNAMENTS } from "./mock-data";
import type { StaticTournament } from "./types";

export function staticStorageKey(scope: string): string {
  return `tournaments-static-view:v1:${encodeURIComponent(scope)}`;
}

export function readStaticTournaments(
  storage: Pick<Storage, "getItem">,
  key: string,
): StaticTournament[] {
  const raw = storage.getItem(key);
  if (raw === null) return structuredClone(INITIAL_STATIC_TOURNAMENTS);
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed))
    throw new Error("Saved tournament data is invalid.");
  const tournaments = parsed.map(validateTournament);
  if (
    new Set(tournaments.map((tournament) => tournament.id)).size !==
    tournaments.length
  )
    throw new Error("Saved tournaments contain duplicate IDs.");
  return tournaments;
}

export function saveStaticTournaments(
  storage: Pick<Storage, "setItem">,
  key: string,
  tournaments: StaticTournament[],
): void {
  const validated = tournaments.map(validateTournament);
  storage.setItem(key, JSON.stringify(validated));
}
