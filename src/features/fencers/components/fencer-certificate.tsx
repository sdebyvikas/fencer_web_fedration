import { useId } from "react";
import type { Fencer } from "../fencers.types";

interface FencerCertificateProps {
  fencer: Fencer;
  issuedOn: string;
}

export function FencerCertificate({
  fencer,
  issuedOn,
}: FencerCertificateProps) {
  const id = useId().replace(/:/g, "");
  const gold = `${id}-gold`;
  const red = `${id}-red`;
  const paper = `${id}-paper`;
  const nameSize = Math.min(62, 1140 / Math.max(fencer.name.length, 1));
  const sealPoints = Array.from({ length: 32 }, (_, index) => {
    const angle = (index * Math.PI) / 16;
    const radius = index % 2 === 0 ? 88 : 80;
    return `${854 + Math.cos(angle) * radius},${139 + Math.sin(angle) * radius}`;
  }).join(" ");

  return (
    <svg
      viewBox="0 0 1000 700"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
      className="block h-auto w-full bg-white shadow-sm"
    >
      <title
        id={`${id}-title`}
      >{`Certificate of Appreciation — ${fencer.name}`}</title>
      <desc id={`${id}-description`}>
        Awarded to {fencer.name} by {fencer.association}. Issued on {issuedOn}.
        Certificate number CERT-{fencer.username}.
      </desc>
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b641e" />
          <stop offset="0.35" stopColor="#eedb95" />
          <stop offset="0.65" stopColor="#b58b32" />
          <stop offset="1" stopColor="#e7d38b" />
        </linearGradient>
        <linearGradient id={red} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#46000b" />
          <stop offset="0.6" stopColor="#920916" />
          <stop offset="1" stopColor="#56000a" />
        </linearGradient>
        <linearGradient id={paper} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f6f4ee" />
        </linearGradient>
      </defs>
      <rect width="1000" height="700" fill={`url(#${paper})`} />
      <rect
        x="26"
        y="26"
        width="948"
        height="648"
        fill="none"
        stroke={`url(#${gold})`}
        strokeWidth="5"
      />
      <path d="M0 0H275L0 275Z" fill={`url(#${red})`} />
      <path
        d="M275 0 0 275M130 0 0 130"
        fill="none"
        stroke={`url(#${gold})`}
        strokeWidth="5"
      />
      <path d="M1000 360V700H660Z" fill={`url(#${red})`} />
      <path
        d="M1000 360 660 700M1000 510 810 700"
        fill="none"
        stroke={`url(#${gold})`}
        strokeWidth="5"
      />
      <g aria-hidden="true">
        <polygon points={sealPoints} fill={`url(#${gold})`} />
        <circle
          cx="854"
          cy="139"
          r="69"
          fill={`url(#${red})`}
          stroke="#e9cd70"
          strokeWidth="3"
        />
        <path
          d="m854 99 12 26 29 4-21 20 5 29-25-14-25 14 5-29-21-20 29-4Z"
          fill="#f5d76d"
        />
      </g>
      <g fill="#292722" fontFamily="Georgia, 'Times New Roman', serif">
        <text x="205" y="120" fontSize="37">
          CERTIFICATE OF
        </text>
        <text x="205" y="164" fontSize="37">
          APPRECIATION
        </text>
        <text x="100" y="280" fontSize="28">
          This certificate is awarded to
        </text>
        <text
          x="100"
          y="355"
          fontSize={nameSize}
          textLength={fencer.name.length > 45 ? 740 : undefined}
          lengthAdjust="spacingAndGlyphs"
        >
          {fencer.name}
        </text>
        <text x="100" y="575" fontSize="29" fontStyle="italic">
          Fencing Association
        </text>
        <text x="100" y="619" fontSize="18">
          Authorized Signatory
        </text>
        <text x="395" y="619" fontSize="18">
          Date Issued
        </text>
      </g>
      <g fill="#59564f" fontFamily="Arial, sans-serif" fontSize="17">
        <text x="100" y="412">
          in appreciation of their dedication, commitment and contribution
        </text>
        <text x="100" y="440">
          to fencing and the sporting community.
        </text>
        <text x="100" y="479">
          {fencer.association}
        </text>
        <text x="395" y="574" fontSize="18" fontWeight="700" fill="#292722">
          {issuedOn}
        </text>
        <text x="100" y="654" fontSize="12" letterSpacing="1">
          CERTIFICATE NO. CERT-{fencer.username}
        </text>
      </g>
      <path
        d="M100 591H310M395 591H605"
        fill="none"
        stroke="#b9aa85"
        strokeWidth="1.5"
      />
    </svg>
  );
}
