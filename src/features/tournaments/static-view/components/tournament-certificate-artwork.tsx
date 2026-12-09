import { useId } from "react";
import { formatDate } from "@/lib/utils";
import { certificateNumber } from "../domain";
import type {
  CertificateAward,
  StaticTournament,
  TournamentParticipant,
} from "../types";

function lines(text: string, limit: number, maxLines = 2): string[] {
  const words = text
    .trim()
    .split(/\s+/)
    .flatMap((word) =>
      word.length > limit
        ? word.match(new RegExp(`.{1,${limit}}`, "g")) || []
        : [word],
    );
  const result: string[] = [];
  let line = "";
  for (const word of words) {
    if (line && `${line} ${word}`.length > limit) {
      result.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) result.push(line);
  return result.length > maxLines
    ? [
        ...result.slice(0, maxLines - 1),
        `${result
          .slice(maxLines - 1)
          .join(" ")
          .slice(0, limit - 3)}...`,
      ]
    : result;
}

export function TournamentCertificateArtwork({
  tournament,
  participant,
  award,
}: {
  tournament: StaticTournament;
  participant: TournamentParticipant;
  award: CertificateAward;
}) {
  const id = useId().replace(/:/g, "");
  const title = award.kind === "MERIT" ? "MERIT" : "PARTICIPATION";
  const date = formatDate(tournament.conductedDate);
  const eventLines = lines(tournament.name, 62, 3);
  const venueLines = lines(
    `Venue: ${tournament.venue || "Not specified"}`,
    76,
    3,
  );
  const seal = Array.from({ length: 32 }, (_, index) => {
    const angle = (index * Math.PI) / 16;
    const radius = index % 2 ? 78 : 85;
    return `${865 + Math.cos(angle) * radius},${137 + Math.sin(angle) * radius}`;
  }).join(" ");
  const medalColor =
    award.medal === "Silver"
      ? "#dce3eb"
      : award.medal === "Bronze"
        ? "#cd9b66"
        : "#f4d77b";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 700"
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
      className="block h-auto w-full bg-white shadow-sm"
    >
      <title
        id={`${id}-title`}
      >{`Certificate of ${title === "MERIT" ? "Merit" : "Participation"} - ${participant.name}`}</title>
      <desc
        id={`${id}-description`}
      >{`${participant.name}, ${tournament.name}, ${award.kind === "MERIT" ? `${award.place}${award.medal ? `, ${award.medal} Medal` : ""}` : "Participant"}, ${date}. ${certificateNumber(tournament, participant)}.`}</desc>
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9b762c" />
          <stop offset="0.4" stopColor="#eedb95" />
          <stop offset="0.7" stopColor="#b58b32" />
          <stop offset="1" stopColor="#e7d38b" />
        </linearGradient>
        <linearGradient id={`${id}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4b000d" />
          <stop offset="0.6" stopColor="#940b1b" />
          <stop offset="1" stopColor="#5d0010" />
        </linearGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f7f4ec" />
        </linearGradient>
      </defs>
      <rect width="1000" height="700" fill={`url(#${id}-paper)`} />
      <rect
        x="26"
        y="26"
        width="948"
        height="648"
        fill="none"
        stroke={`url(#${id}-gold)`}
        strokeWidth="5"
      />
      <path d="M0 0H205L0 205Z" fill={`url(#${id}-red)`} />
      <path
        d="M205 0 0 205M100 0 0 100"
        fill="none"
        stroke={`url(#${id}-gold)`}
        strokeWidth="4"
      />
      <path d="M1000 360V700H660Z" fill={`url(#${id}-red)`} />
      <path
        d="M1000 360 660 700M1000 510 810 700"
        fill="none"
        stroke={`url(#${id}-gold)`}
        strokeWidth="4"
      />
      <g aria-hidden="true">
        <polygon points={seal} fill={`url(#${id}-gold)`} />
        <circle
          cx="865"
          cy="137"
          r="66"
          fill={`url(#${id}-red)`}
          stroke={medalColor}
          strokeWidth="3"
        />
        {award.kind === "MERIT" ? (
          <>
            <text
              x="865"
              y="134"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontSize="29"
              fill={medalColor}
            >
              {award.position === 1
                ? "1st"
                : award.position === 2
                  ? "2nd"
                  : award.position === 3
                    ? "3rd"
                    : "4th"}
            </text>
            <text
              x="865"
              y="161"
              textAnchor="middle"
              fontFamily="Arial, sans-serif"
              fontSize="16"
              fill={medalColor}
            >
              {award.medal || "MERIT"}
            </text>
          </>
        ) : (
          <path
            d="m865 100 11 24 27 4-19 19 4 27-23-13-23 13 4-27-19-19 27-4Z"
            fill={medalColor}
          />
        )}
      </g>
      <g fill="#292722" fontFamily="Georgia, 'Times New Roman', serif">
        <text x="190" y="110" fontSize="36">
          CERTIFICATE OF
        </text>
        <text x="190" y="155" fontSize={title === "MERIT" ? 42 : 36}>
          {title}
        </text>
        <text x="100" y="238" fontSize="25">
          This certificate is awarded to
        </text>
        <text
          x="100"
          y="303"
          fontSize={Math.min(56, 1250 / Math.max(participant.name.length, 1))}
          textLength={participant.name.length > 40 ? 740 : undefined}
          lengthAdjust="spacingAndGlyphs"
        >
          {participant.name}
        </text>
        <text x="100" y="588" fontSize="25" fontStyle="italic">
          Tournament Committee
        </text>
        <text x="100" y="632" fontSize="17">
          Authorized Signatory
        </text>
        <text x="430" y="632" fontSize="17">
          Event Date
        </text>
      </g>
      <g fontFamily="Arial, sans-serif" fill="#57534b">
        <text x="100" y="340" fontSize="18">
          {award.kind === "MERIT"
            ? `for securing ${award.place}${award.medal ? ` - ${award.medal} Medal` : ""} in`
            : "for participating in"}
        </text>
        {eventLines.map((line, index) => (
          <text
            key={index}
            x="100"
            y={369 + index * 26}
            fontSize={eventLines.length > 2 ? 21 : 24}
            fontWeight="700"
            fill="#292722"
          >
            {line}
          </text>
        ))}
        <text
          x="100"
          y="453"
          fontSize="16"
        >{`${tournament.sport} | ${tournament.level} | ${tournament.gender} | ${tournament.category}`}</text>
        <text x="100" y="483" fontSize="17">
          Conducted on {date}
        </text>
        {venueLines.map((line, index) => (
          <text key={index} x="100" y={503 + index * 22} fontSize="16">
            {line}
          </text>
        ))}
        <text x="430" y="588" fontSize="18" fontWeight="700" fill="#292722">
          {date}
        </text>
        <text x="100" y="659" fontSize="10.5" letterSpacing="0.5">
          CERTIFICATE NO. {certificateNumber(tournament, participant)}
        </text>
      </g>
      <path
        d="M100 605H330M430 605H640"
        fill="none"
        stroke="#b9aa85"
        strokeWidth="1.5"
      />
    </svg>
  );
}
