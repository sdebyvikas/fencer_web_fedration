import type { RoleType, SportType } from "@/types/federation.types";

export interface FederationTenant {
  id: string;
  name: string;
  shortName: string;
  category: "FEDERATION" | "STATE_ASSOCIATION" | "SUPER_ADMIN" | "DSO" | "CLUB" | "SCHOOL";
  sport: SportType;
  badgeEmoji: string;
  headlineLine1: string;
  headlineLine2: string;
  headlineHighlightColor?: string;
  subTagline: string;
  description: string;
  bannerImage: string;
  themeColor: string;
  demoUser: {
    id: string;
    name: string;
    email: string;
    role: RoleType;
    password: string;
  };
  stats: {
    states: number;
    clubs: number;
    athletes: string;
    tournaments: number;
  };
}

/**
 * Backend-ready Federation & State Association Data JSON (Cricket Removed)
 */
export const FEDERATION_TENANTS: FederationTenant[] = [
  {
    id: "fed-athlete",
    name: "FEDERATION Athlete",
    shortName: "Athlete Federation",
    category: "FEDERATION",
    sport: "football",
    badgeEmoji: "⚽",
    headlineLine1: "PLAY HARD.",
    headlineLine2: "WIN TOGETHER.",
    headlineHighlightColor: "text-lime-400",
    subTagline: "One Team. One Dream. One Victory.",
    description: "National Governing Council for Leagues, Clubs, & Elite Athletes.",
    bannerImage: "/images/football-banner.png",
    themeColor: "green",
    demoUser: {
      id: "user-fed-athlete",
      name: "Sunil Chhetri (Commissioner)",
      email: "athlete.admin@axeplay.sports",
      role: "FEDERATION_ADMIN",
      password: "password123",
    },
    stats: {
      states: 28,
      clubs: 520,
      athletes: "18,200",
      tournaments: 30,
    },
  },
  {
    id: "fed-badminton",
    name: "FEDERATION Badminton",
    shortName: "Badminton Federation",
    category: "FEDERATION",
    sport: "badminton",
    badgeEmoji: "🏸",
    headlineLine1: "SMASH HARD.",
    headlineLine2: "RULE THE COURT.",
    headlineHighlightColor: "text-cyan-400",
    subTagline: "Speed. Precision. National Glory.",
    description: "National Federation for Elite Shuttlers, Ranking & Grand Prix.",
    bannerImage: "/images/badminton-banner.jpeg",
    themeColor: "purple",
    demoUser: {
      id: "user-fed-badminton",
      name: "Ananya Gopichand",
      email: "badminton.admin@axeplay.sports",
      role: "FEDERATION_ADMIN",
      password: "password123",
    },
    stats: {
      states: 26,
      clubs: 310,
      athletes: "8,920",
      tournaments: 24,
    },
  },
  {
    id: "fed-chess",
    name: "FEDERATION Chess",
    shortName: "Chess Federation",
    category: "FEDERATION",
    sport: "chess",
    badgeEmoji: "♟️",
    headlineLine1: "THINK DEEP.",
    headlineLine2: "MASTER THE BOARD.",
    headlineHighlightColor: "text-amber-400",
    subTagline: "Strategy. Intellect. Ultimate Checkmate.",
    description: "Official National Governing Body for Grandmasters & FIDE Ratings.",
    bannerImage: "/images/chess-banner.png",
    themeColor: "amber",
    demoUser: {
      id: "user-fed-chess",
      name: "Viswanathan Anand (Director)",
      email: "chess.admin@axeplay.sports",
      role: "FEDERATION_ADMIN",
      password: "password123",
    },
    stats: {
      states: 30,
      clubs: 280,
      athletes: "11,400",
      tournaments: 42,
    },
  },
  {
    id: "state-ksba",
    name: "State Badminton Association",
    shortName: "Karnataka Badminton (State)",
    category: "STATE_ASSOCIATION",
    sport: "badminton",
    badgeEmoji: "🏸",
    headlineLine1: "STATE POWER.",
    headlineLine2: "COURT EXCELLENCE.",
    headlineHighlightColor: "text-cyan-300",
    subTagline: "Karnataka State Badminton Association.",
    description: "Managing 31 district chapters, local shuttle academies & state trials.",
    bannerImage: "/images/badminton-banner.jpg",
    themeColor: "purple",
    demoUser: {
      id: "user-state-badminton",
      name: "Pooja Padukone (Executive)",
      email: "karnataka.badminton@axeplay.sports",
      role: "STATE_ADMIN",
      password: "password123",
    },
    stats: {
      states: 1,
      clubs: 85,
      athletes: "2,650",
      tournaments: 4,
    },
  },
  {
    id: "super-admin",
    name: "Super Admin National Apex",
    shortName: "Super Admin (Apex)",
    category: "SUPER_ADMIN",
    sport: "all",
    badgeEmoji: "👑",
    headlineLine1: "GOVERN ALL.",
    headlineLine2: "EMPOWER SPORTS.",
    headlineHighlightColor: "text-amber-300",
    subTagline: "National Sports Apex Administration Council.",
    description: "Master governance board overseeing all national sports federations.",
    bannerImage: "/images/football-banner.jpg",
    themeColor: "blue",
    demoUser: {
      id: "user-super-admin",
      name: "Rajeshwar Sharma (Apex Chief)",
      email: "superadmin@axeplay.sports",
      role: "SUPER_ADMIN",
      password: "password123",
    },
    stats: {
      states: 28,
      clubs: 1720,
      athletes: "59,470",
      tournaments: 144,
    },
  },
  {
    id: "dso-mysuru",
    name: "District Sports Office (DSO)",
    shortName: "Mysuru DSO (District)",
    category: "DSO",
    sport: "badminton",
    badgeEmoji: "🏛️",
    headlineLine1: "DISTRICT POWER.",
    headlineLine2: "GRASSROOT GLORY.",
    headlineHighlightColor: "text-blue-400",
    subTagline: "Mysuru District Sports Authority & Youth Services.",
    description: "Governing grassroots school talent, district clubs & selection trials.",
    bannerImage: "/images/badminton-banner.jpeg",
    themeColor: "blue",
    demoUser: {
      id: "user-dso-mysuru",
      name: "Ramesh Kumar (District Sports Officer)",
      email: "dso.mysuru@axeplay.sports",
      role: "DSO_ADMIN",
      password: "password123",
    },
    stats: {
      states: 1,
      clubs: 24,
      athletes: "1,450",
      tournaments: 6,
    },
  },
  {
    id: "club-bengaluru",
    name: "Sports Club & Academy",
    shortName: "Bengaluru Smashers Club",
    category: "CLUB",
    sport: "badminton",
    badgeEmoji: "🏸",
    headlineLine1: "TRAIN HARD.",
    headlineLine2: "DOMINATE THE ARENA.",
    headlineHighlightColor: "text-purple-400",
    subTagline: "Bengaluru Smashers Elite Academy.",
    description: "Coaching academy training champions for state & national championships.",
    bannerImage: "/images/badminton-banner.jpg",
    themeColor: "purple",
    demoUser: {
      id: "user-club-bengaluru",
      name: "David Coach (Head Coach)",
      email: "club.bengaluru@axeplay.sports",
      role: "CLUB_ADMIN",
      password: "password123",
    },
    stats: {
      states: 1,
      clubs: 1,
      athletes: "120",
      tournaments: 8,
    },
  },
  {
    id: "school-greenwood",
    name: "School Sports Department",
    shortName: "Greenwood High Sports",
    category: "SCHOOL",
    sport: "badminton",
    badgeEmoji: "🏫",
    headlineLine1: "STUDENT TALENT.",
    headlineLine2: "INTER-SCHOOL CHAMPIONS.",
    headlineHighlightColor: "text-amber-400",
    subTagline: "Greenwood High Physical Education & Sports Dept.",
    description: "Developing school student-athletes for inter-school & state championships.",
    bannerImage: "/images/football-banner.png",
    themeColor: "amber",
    demoUser: {
      id: "user-school-greenwood",
      name: "Sunita Rao (Sports Director)",
      email: "school.greenwood@axeplay.sports",
      role: "SCHOOL_ADMIN",
      password: "password123",
    },
    stats: {
      states: 1,
      clubs: 0,
      athletes: "85",
      tournaments: 4,
    },
  },
];
