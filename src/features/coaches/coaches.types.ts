// src/features/coaches/coaches.types.ts

export type SportType =
  | "ARCHERY"
  | "FOOTBALL"
  | "VOLLEYBALL"
  | "BADMINTON"
  | "ATHLETICS"
  | "BASKETBALL"
  | "SHOOTING"
  | "SWIMMING"
  | "OTHER";

export type CoachRole =
  | "NATIONAL_HEAD_COACH"
  | "NATIONAL_ASST_COACH"
  | "STATE_HEAD_COACH"
  | "ACADEMY_HEAD_COACH"
  | "STRENGTH_CONDITIONING_COACH";

export interface SportOptionConfig {
  sportId: SportType;
  sportName: string;
  code: string;
  disciplines: { label: string; value: string }[];
  certifications: { label: string; value: string }[];
}

export const MULTI_SPORT_CONFIGS: Record<SportType, SportOptionConfig> = {
  ARCHERY: {
    sportId: "ARCHERY",
    sportName: "Archery",
    code: "ARC",
    certifications: [
      { label: "NIS Certified (SAI Diploma in Sports Coaching)", value: "NIS_CERTIFIED" },
      { label: "World Archery Level 3 (International Master)", value: "WORLD_ARCHERY_L3" },
      { label: "World Archery Level 2 (Senior National Coach)", value: "WORLD_ARCHERY_L2" },
      { label: "World Archery Level 1 (National Coach)", value: "WORLD_ARCHERY_L1" },
      { label: "State Association Certified (Grade-B)", value: "STATE_GRADE_B" },
      { label: "Grassroots / Club Instructor", value: "GRASSROOTS_CLUB" },
    ],
    disciplines: [
      { label: "Recurve Archery (Olympic 70m)", value: "RECURVE" },
      { label: "Compound Archery (50m)", value: "COMPOUND" },
      { label: "Indian Round (Bamboo 30m/50m)", value: "INDIAN_ROUND" },
      { label: "All Disciplines / Head Coach", value: "MULTI_DISCIPLINE" },
    ],
  },
  FOOTBALL: {
    sportId: "FOOTBALL",
    sportName: "Football",
    code: "FB",
    certifications: [
      { label: "AFC Pro Diploma (Elite / National Team)", value: "AFC_PRO" },
      { label: "AFC 'A' Diploma (Senior Championship)", value: "AFC_A" },
      { label: "AFC 'B' Diploma (Youth & State League)", value: "AFC_B" },
      { label: "AIFF 'C' License (Grassroots Development)", value: "AIFF_C" },
      { label: "AIFF 'D' License (Introductory Coaching)", value: "AIFF_D" },
      { label: "NIS Certified (SAI Patiala Diploma)", value: "NIS_CERTIFIED" },
    ],
    disciplines: [
      { label: "Tactical Head Coach (11v11)", value: "TACTICAL_HEAD" },
      { label: "Goalkeeping Specialist", value: "GOALKEEPING" },
      { label: "Youth & Grassroots Academy Coach", value: "YOUTH_DEVELOPMENT" },
      { label: "Physical Fitness & Conditioning Coach", value: "FITNESS_CONDITIONING" },
    ],
  },
  VOLLEYBALL: {
    sportId: "VOLLEYBALL",
    sportName: "Volleyball",
    code: "VB",
    certifications: [
      { label: "FIVB Level 3 (High Performance Master Coach)", value: "FIVB_L3" },
      { label: "FIVB Level 2 (Senior National Coach)", value: "FIVB_L2" },
      { label: "FIVB Level 1 (State & Club Coach)", value: "FIVB_L1" },
      { label: "NIS Certified (SAI Diploma)", value: "NIS_CERTIFIED" },
      { label: "State Volleyball Association Certified", value: "STATE_CERTIFIED" },
    ],
    disciplines: [
      { label: "Setter & Playmaking Specialist", value: "SETTER_TACTICS" },
      { label: "Attacking & Spiking Coach", value: "ATTACK_SPIKING" },
      { label: "Defense & Libero Specialist", value: "DEFENSE_LIBERO" },
      { label: "Beach Volleyball Coach", value: "BEACH_VOLLEYBALL" },
      { label: "Indoor Volleyball (Head Coach)", value: "INDOOR_VOLLEYBALL" },
    ],
  },
  BADMINTON: {
    sportId: "BADMINTON",
    sportName: "Badminton",
    code: "BDM",
    certifications: [
      { label: "BWF Level 3 (High Performance International)", value: "BWF_L3" },
      { label: "BWF Level 2 (Advanced National Coach)", value: "BWF_L2" },
      { label: "BWF Level 1 (Club & Academy Coach)", value: "BWF_L1" },
      { label: "NIS Certified (SAI Diploma)", value: "NIS_CERTIFIED" },
      { label: "BAI State Certified Coach", value: "BAI_CERTIFIED" },
    ],
    disciplines: [
      { label: "Singles Specialist", value: "SINGLES" },
      { label: "Doubles & Mixed Specialist", value: "DOUBLES_MIXED" },
      { label: "Stroke Technique & Footwork Coach", value: "TECHNIQUE_STROKES" },
      { label: "Head Coach / High Performance", value: "HIGH_PERFORMANCE" },
    ],
  },
  ATHLETICS: {
    sportId: "ATHLETICS",
    sportName: "Athletics & Track",
    code: "ATH",
    certifications: [
      { label: "World Athletics Level 3 (Senior Master Coach)", value: "WORLD_ATHLETICS_L3" },
      { label: "World Athletics Level 2 (National Coach)", value: "WORLD_ATHLETICS_L2" },
      { label: "World Athletics Level 1 (Youth & Junior Coach)", value: "WORLD_ATHLETICS_L1" },
      { label: "NIS Certified (SAI Diploma)", value: "NIS_CERTIFIED" },
      { label: "AFI State Certified Coach", value: "AFI_CERTIFIED" },
    ],
    disciplines: [
      { label: "Sprints & Relays (100m, 200m, 400m)", value: "SPRINTS_RELAYS" },
      { label: "Middle & Long Distance (800m - Marathon)", value: "MIDDLE_LONG_DISTANCE" },
      { label: "Jumps (High, Long, Triple, Pole Vault)", value: "JUMPS" },
      { label: "Throws (Javelin, Shot Put, Discus)", value: "THROWS" },
    ],
  },
  BASKETBALL: {
    sportId: "BASKETBALL",
    sportName: "Basketball",
    code: "BB",
    certifications: [
      { label: "FIBA Level 3 (Elite Master Coach)", value: "FIBA_L3" },
      { label: "FIBA Level 2 (National / State League)", value: "FIBA_L2" },
      { label: "FIBA Level 1 (Club / Academy)", value: "FIBA_L1" },
      { label: "NIS Certified (SAI Diploma)", value: "NIS_CERTIFIED" },
      { label: "BFI State Certified Coach", value: "BFI_CERTIFIED" },
    ],
    disciplines: [
      { label: "Tactical Head Coach (5v5)", value: "HEAD_COACH" },
      { label: "Shooting & Fundamental Skills Coach", value: "SHOOTING_SKILLS" },
      { label: "Defense & Transition Specialist", value: "DEFENSE_TACTICS" },
      { label: "3x3 Basketball Specialist", value: "THREE_ON_THREE" },
    ],
  },
  SHOOTING: {
    sportId: "SHOOTING",
    sportName: "Shooting Sport",
    code: "SHT",
    certifications: [
      { label: "ISSF Class 'A' (Olympic & World Cup Coach)", value: "ISSF_A" },
      { label: "ISSF Class 'B' (Senior National Coach)", value: "ISSF_B" },
      { label: "ISSF Class 'C' (Development Coach)", value: "ISSF_C" },
      { label: "NIS Certified (SAI Diploma)", value: "NIS_CERTIFIED" },
      { label: "NRAI State Certified Coach", value: "NRAI_CERTIFIED" },
    ],
    disciplines: [
      { label: "10m Air Rifle / 50m 3-Positions Rifle", value: "AIR_RIFLE" },
      { label: "10m Air Pistol / 25m Rapid Fire Pistol", value: "AIR_PISTOL" },
      { label: "Shotgun (Trap & Skeet)", value: "SHOTGUN_TRAP_SKEET" },
    ],
  },
  SWIMMING: {
    sportId: "SWIMMING",
    sportName: "Aquatics & Swimming",
    code: "SWM",
    certifications: [
      { label: "World Aquatics Level 3 (Elite Master Coach)", value: "WORLD_AQUATICS_L3" },
      { label: "World Aquatics Level 2 (National Coach)", value: "WORLD_AQUATICS_L2" },
      { label: "World Aquatics Level 1 (Development Coach)", value: "WORLD_AQUATICS_L1" },
      { label: "NIS Certified (SAI Diploma)", value: "NIS_CERTIFIED" },
      { label: "SFI State Certified Coach", value: "SFI_CERTIFIED" },
    ],
    disciplines: [
      { label: "Freestyle & Butterfly Sprint Specialist", value: "SPRINT_STROKES" },
      { label: "Backstroke & Breaststroke Specialist", value: "DISTANCE_STROKES" },
      { label: "Open Water & Marathon Swimming", value: "OPEN_WATER" },
      { label: "Water Polo & High Performance", value: "WATER_POLO" },
    ],
  },
  OTHER: {
    sportId: "OTHER",
    sportName: "Other Sports",
    code: "SPT",
    certifications: [
      { label: "NIS Certified (SAI Diploma in Sports Coaching)", value: "NIS_CERTIFIED" },
      { label: "International Apex Federation Master Coach", value: "INTERNATIONAL_MASTER" },
      { label: "International Federation Level-2 Senior Coach", value: "INTERNATIONAL_L2" },
      { label: "International Federation Level-1 National Coach", value: "INTERNATIONAL_L1" },
      { label: "State Sports Association Grade-A", value: "STATE_GRADE_A" },
      { label: "State Sports Association Grade-B", value: "STATE_GRADE_B" },
      { label: "Grassroots / Club Instructor", value: "GRASSROOTS_CLUB" },
    ],
    disciplines: [
      { label: "Head Coach / Tactical In-Charge", value: "HEAD_COACH" },
      { label: "Assistant Coach / Skills Specialist", value: "ASSISTANT_COACH" },
      { label: "Strength & Conditioning Specialist", value: "STRENGTH_CONDITIONING" },
      { label: "Youth & Grassroots Development", value: "YOUTH_DEVELOPMENT" },
    ],
  },
};

export interface CoachItem {
  _id?: string;
  id?: string;
  federationId?: string;
  federationName?: string;
  sport: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  dob: string;
  licenseNumber: string;
  certificationLevel: string;
  primaryDiscipline: string;
  specialization?: string;
  experienceYears: number;
  state: string;
  assignedAcademy?: string;
  role: CoachRole;
  aadhaarNumber?: string;
  achievements?: string;
  licenseExpiryDate?: string;
  status: "ACTIVE" | "SUSPENDED" | "EXPIRED";
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCoachRequest {
  federationId?: string;
  federationName?: string;
  sport: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  dob: string;
  certificationLevel: string;
  primaryDiscipline: string;
  specialization?: string;
  experienceYears: number;
  state: string;
  assignedAcademy?: string;
  role: CoachRole;
  aadhaarNumber?: string;
  achievements?: string;
}
