import { useRef, useState } from "react";
import { ArrowLeft, Download, Eye, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { downloadCertificatePdf } from "@/features/fencers/certificate-pdf";
import { certificateNumber, getCertificateAward } from "../domain";
import type { StaticTournament } from "../types";
import { MeritCertificate } from "./merit-certificate";
import { ParticipationCertificate } from "./participation-certificate";
import { StaticModal, controlClass } from "./static-modal";

export function TournamentCertificatesModal({
  tournament,
  onClose,
}: {
  tournament: StaticTournament;
  onClose: () => void;
}) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);
  const participant = tournament.participants.find(
    (entry) => entry.id === selectedId,
  );
  const award = participant
    ? getCertificateAward(tournament, participant.id)
    : null;
  const filtered = tournament.participants.filter((entry) =>
    `${entry.name} ${entry.username}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const download = async () => {
    if (!participant || downloading) return;
    setDownloading(true);
    setError("");
    try {
      const svg = previewRef.current?.querySelector("svg");
      if (!svg) throw new Error("Certificate is not ready.");
      await downloadCertificatePdf(
        svg,
        certificateNumber(tournament, participant),
      );
    } catch {
      setError("Could not download the certificate. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <StaticModal
      title={
        participant
          ? `Certificate of ${award?.kind === "MERIT" ? "Merit" : "Participation"}`
          : "Tournament Certificates"
      }
      description={
        participant
          ? `${participant.name} · ${tournament.name}`
          : `${tournament.name} · Top four receive Merit; other participants receive Participation.`
      }
      onClose={onClose}
      wide
      footer={
        participant ? (
          <>
            <Button
              type="button"
              variant="outline"
              disabled={downloading}
              onClick={() => {
                setSelectedId(null);
                setError("");
              }}
              className="mr-auto"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Participants
            </Button>
            {error && (
              <p role="alert" className="text-xs text-destructive">
                {error}
              </p>
            )}
            <Button
              type="button"
              disabled={downloading}
              aria-busy={downloading}
              onClick={download}
            >
              {downloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {downloading ? "Downloading..." : "Download PDF"}
            </Button>
          </>
        ) : (
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
        )
      }
    >
      {participant ? (
        <div ref={previewRef} className="rounded-lg bg-muted/30 p-1 sm:p-3">
          {award?.kind === "MERIT" ? (
            <MeritCertificate
              tournament={tournament}
              participant={participant}
            />
          ) : (
            <ParticipationCertificate
              tournament={tournament}
              participant={participant}
            />
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <Input
            aria-label="Search certificate participants"
            placeholder="Search participants by name or username..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className={controlClass}
          />
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="p-3">Participant</th>
                  <th className="p-3">Certificate</th>
                  <th className="p-3">Result</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((entry) => {
                  const result = getCertificateAward(tournament, entry.id);
                  return (
                    <tr key={entry.id}>
                      <td className="p-3 font-semibold">
                        {entry.name}
                        <span className="mt-1 block font-mono text-xs font-normal text-muted-foreground">
                          {entry.username}
                        </span>
                      </td>
                      <td className="p-3">
                        Certificate of{" "}
                        {result.kind === "MERIT" ? "Merit" : "Participation"}
                      </td>
                      <td className="p-3">
                        {result.kind === "MERIT"
                          ? `${result.place}${result.medal ? ` / ${result.medal}` : ""}`
                          : "Participant"}
                      </td>
                      <td className="p-3">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          aria-label={`Preview certificate for ${entry.name}`}
                          onClick={() => {
                            setSelectedId(entry.id);
                            setError("");
                          }}
                        >
                          <Eye className="h-3.5 w-3.5" /> Preview / PDF
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {!filtered.length && (
              <p className="p-8 text-center text-sm text-muted-foreground">
                No matching participants.
              </p>
            )}
          </div>
        </div>
      )}
    </StaticModal>
  );
}
