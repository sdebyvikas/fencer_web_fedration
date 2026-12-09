import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { errorMessage, todayDate } from "../domain";
import {
  CATEGORIES,
  GENDERS,
  LEVELS,
  SPORTS,
  type TournamentDraft,
} from "../types";
import { StaticModal, controlClass } from "./static-modal";

export function CreateTournamentModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (draft: TournamentDraft) => void;
}) {
  const [draft, setDraft] = useState<TournamentDraft>({
    name: "",
    sport: "Badminton",
    level: "National",
    gender: "Male",
    category: "Senior",
    conductedDate: "",
    venue: "",
  });
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    try {
      onSave(draft);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  };
  return (
    <StaticModal
      title="Create Tournament"
      description="Record a completed historical event, then add its participants and winners."
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="create-static-tournament">
            Create Tournament
          </Button>
        </>
      }
    >
      <form
        id="create-static-tournament"
        onSubmit={submit}
        className="space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            1. Tournament Details (Historical Event)
          </h3>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Status: Completed
          </span>
        </div>
        <label className="flex flex-col gap-2 text-xs font-semibold">
          Tournament Name *
          <Input
            required
            minLength={2}
            maxLength={120}
            value={draft.name}
            placeholder="Enter tournament name"
            className={controlClass}
            onChange={(event) =>
              setDraft({ ...draft, name: event.target.value })
            }
          />
        </label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-xs font-semibold">
            Sport
            <select
              value={draft.sport}
              className={controlClass}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  sport: event.target.value as TournamentDraft["sport"],
                })
              }
            >
              {SPORTS.map((sport) => (
                <option key={sport}>{sport}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold">
            Level
            <select
              value={draft.level}
              className={controlClass}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  level: event.target.value as TournamentDraft["level"],
                })
              }
            >
              {LEVELS.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold">
            Gender
            <select
              value={draft.gender}
              className={controlClass}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  gender: event.target.value as TournamentDraft["gender"],
                })
              }
            >
              {GENDERS.map((gender) => (
                <option key={gender}>{gender}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold">
            Category
            <select
              value={draft.category}
              className={controlClass}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  category: event.target.value as TournamentDraft["category"],
                })
              }
            >
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold">
            Conducted Date *
            <Input
              type="date"
              required
              max={todayDate()}
              value={draft.conductedDate}
              className={controlClass}
              onChange={(event) =>
                setDraft({ ...draft, conductedDate: event.target.value })
              }
            />
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold">
            Venue / City
            <Input
              maxLength={150}
              value={draft.venue}
              placeholder="Venue or city"
              className={controlClass}
              onChange={(event) =>
                setDraft({ ...draft, venue: event.target.value })
              }
            />
          </label>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>
    </StaticModal>
  );
}
