import { useState } from "react";
import { createStaticTournament, errorMessage } from "./domain";
import { INITIAL_STATIC_TOURNAMENTS } from "./mock-data";
import {
  readStaticTournaments,
  saveStaticTournaments,
  staticStorageKey,
} from "./storage";
import type { StaticTournament, TournamentDraft } from "./types";

export function useStaticTournaments(scope: string) {
  const key = staticStorageKey(scope);
  const [state, setState] = useState<{
    records: StaticTournament[];
    storageError: string;
  }>(() => {
    if (typeof window === "undefined")
      return {
        records: structuredClone(INITIAL_STATIC_TOURNAMENTS),
        storageError: "",
      };
    try {
      return {
        records: readStaticTournaments(window.localStorage, key),
        storageError: "",
      };
    } catch {
      return {
        records: [],
        storageError:
          "Saved demo tournaments could not be loaded. Existing browser data has been left untouched.",
      };
    }
  });

  const persist = (records: StaticTournament[]) => {
    if (state.storageError) throw new Error(state.storageError);
    try {
      saveStaticTournaments(window.localStorage, key, records);
    } catch (error) {
      throw new Error(
        `Could not save tournaments in this browser. ${errorMessage(error)}`,
      );
    }
    setState({ records, storageError: "" });
  };

  const create = (draft: TournamentDraft) => {
    const tournament = createStaticTournament(draft);
    persist([tournament, ...state.records]);
    return tournament;
  };
  const update = (
    id: string,
    updater: (tournament: StaticTournament) => StaticTournament,
  ) => {
    const tournament = state.records.find((record) => record.id === id);
    if (!tournament) throw new Error("Tournament was not found.");
    const updated = updater(tournament);
    persist(
      state.records.map((record) => (record.id === id ? updated : record)),
    );
  };
  return { ...state, create, update };
}
