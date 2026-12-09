// src/features/camps/camps.store.ts
import { useState, useEffect } from "react";
import type {
  Coach,
  CampEvent,
  CreateCampPayload,
  PlayerEvaluation,
  CampCoachAssignment,
} from "./camps.types";

export interface MockPlayer {
  id: string;
  name: string;
  age: number;
  gender: "MALE" | "FEMALE";
  club: string;
  district: string;
  sport: string;
  ranking?: number;
  contact: string;
}

export const INITIAL_PLAYERS: MockPlayer[] = [
  { id: "p1", name: "Aarav Sharma", age: 17, gender: "MALE", club: "Mumbai Archery Club", district: "Mumbai City", sport: "Archery", ranking: 1, contact: "+91 98201 11223" },
  { id: "p2", name: "Isha Patil", age: 18, gender: "FEMALE", club: "Pune Target Academy", district: "Pune", sport: "Archery", ranking: 2, contact: "+91 98201 22334" },
  { id: "p3", name: "Rohan Kulkarni", age: 16, gender: "MALE", club: "Thane Bullseye Guild", district: "Thane", sport: "Archery", ranking: 4, contact: "+91 98201 33445" },
  { id: "p4", name: "Sneha Deshmukh", age: 19, gender: "FEMALE", club: "Nagpur Arrow Sports", district: "Nagpur", sport: "Archery", ranking: 3, contact: "+91 98201 44556" },
  { id: "p5", name: "Kabir Khan", age: 17, gender: "MALE", club: "Nashik Bowmen Center", district: "Nashik", sport: "Archery", ranking: 7, contact: "+91 98201 55667" },
  { id: "p6", name: "Ananya Joshi", age: 16, gender: "FEMALE", club: "Kolhapur Sports Hub", district: "Kolhapur", sport: "Archery", ranking: 5, contact: "+91 98201 66778" },
  { id: "p7", name: "Yashvardhan Shinde", age: 18, gender: "MALE", club: "Aurangabad Elite Club", district: "Chhatrapati Sambhajinagar", sport: "Archery", ranking: 8, contact: "+91 98201 77889" },
  { id: "p8", name: "Tanvi Sawant", age: 17, gender: "FEMALE", club: "Mumbai Archery Club", district: "Mumbai Suburban", sport: "Archery", ranking: 6, contact: "+91 98201 88990" },
  { id: "p9", name: "Aditya Gaikwad", age: 19, gender: "MALE", club: "Solapur Target Association", district: "Solapur", sport: "Archery", ranking: 10, contact: "+91 98201 99001" },
  { id: "p10", name: "Rituja More", age: 18, gender: "FEMALE", club: "Satara Archery Academy", district: "Satara", sport: "Archery", ranking: 9, contact: "+91 98201 00112" },
  { id: "p11", name: "Varun Jadhav", age: 16, gender: "MALE", club: "Pune Target Academy", district: "Pune", sport: "Archery", ranking: 12, contact: "+91 98201 11335" },
  { id: "p12", name: "Pooja Bhosle", age: 17, gender: "FEMALE", club: "Thane Bullseye Guild", district: "Thane", sport: "Archery", ranking: 11, contact: "+91 98201 22446" },
];

export const INITIAL_COACHES: Coach[] = [
  {
    id: "c1",
    name: "Rajeshwar Sharma",
    email: "rajeshwar.coach@axeplay.com",
    phone: "+91 98210 44551",
    sport: "Archery",
    specialization: "Head Coach & Technical Evaluator",
    experienceYears: 12,
    certifications: ["NIS Certified Level 3", "World Archery Coach Diploma"],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    status: "ACTIVE",
    assignedCampsCount: 2,
    stateName: "Maharashtra",
    createdAt: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "c2",
    name: "Sunita Rao",
    email: "sunita.fitness@axeplay.com",
    phone: "+91 98210 88224",
    sport: "Archery",
    specialization: "Fitness & Conditioning Lead",
    experienceYears: 9,
    certifications: ["SAI Elite Fitness Trainer", "Biomechanics Specialist"],
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    status: "ACTIVE",
    assignedCampsCount: 2,
    stateName: "Maharashtra",
    createdAt: "2026-02-01T10:00:00.000Z",
  },
  {
    id: "c3",
    name: "Vikram Malhotra",
    email: "vikram.m@axeplay.com",
    phone: "+91 98210 99441",
    sport: "Archery",
    specialization: "Recurve Technical Specialist",
    experienceYears: 7,
    certifications: ["National Gold Medalist Coach"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    status: "ACTIVE",
    assignedCampsCount: 1,
    stateName: "Maharashtra",
    createdAt: "2026-03-10T10:00:00.000Z",
  },
  {
    id: "c4",
    name: "Pooja Varma",
    email: "pooja.varma@axeplay.com",
    phone: "+91 98210 11993",
    sport: "Archery",
    specialization: "Mental Conditioning & Psychology",
    experienceYears: 6,
    certifications: ["Sports Psychology Specialist"],
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    status: "ACTIVE",
    assignedCampsCount: 1,
    stateName: "Maharashtra",
    createdAt: "2026-04-05T10:00:00.000Z",
  },
];

export const INITIAL_CAMPS: CampEvent[] = [
  {
    id: "camp-01",
    name: "Maharashtra State Junior Selection & Performance Camp 2026",
    sport: "Archery",
    category: "SELECTION_CAMP",
    venue: "Balewadi High Performance Sports Complex",
    city: "Pune",
    state: "Maharashtra",
    startDate: "2026-09-20",
    endDate: "2026-09-30",
    status: "ONGOING",
    description: "Intensive 10-day state camp to evaluate and select the top archers representing Maharashtra at the upcoming 42nd Junior National Championships.",
    maxCapacity: 15,
    totalAthletes: 8,
    coachesCount: 2,
    playerIds: ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"],
    coachAssignments: [
      {
        coachId: "c1",
        coachName: "Rajeshwar Sharma",
        coachSpecialization: "Head Coach & Technical Evaluator",
        assignedRole: "Technical Lead",
        playerIds: ["p1", "p2", "p3", "p4"],
      },
      {
        coachId: "c2",
        coachName: "Sunita Rao",
        coachSpecialization: "Fitness & Conditioning Lead",
        assignedRole: "Conditioning Specialist",
        playerIds: ["p5", "p6", "p7", "p8"],
      },
    ],
    evaluations: [
      {
        playerId: "p1",
        playerName: "Aarav Sharma",
        playerClub: "Mumbai Archery Club",
        playerAge: 17,
        playerGender: "MALE",
        coachId: "c1",
        coachName: "Rajeshwar Sharma",
        fitnessScore: 92,
        skillScore: 9.4,
        attendancePercentage: 100,
        verdict: "SELECTED",
        remarks: "Exceptional arrow grouping under wind pressure. Top contender for singles category.",
        updatedAt: "2026-09-22T14:30:00.000Z",
      },
      {
        playerId: "p2",
        playerName: "Isha Patil",
        playerClub: "Pune Target Academy",
        playerAge: 18,
        playerGender: "FEMALE",
        coachId: "c1",
        coachName: "Rajeshwar Sharma",
        fitnessScore: 88,
        skillScore: 8.9,
        attendancePercentage: 95,
        verdict: "SELECTED",
        remarks: "Consistent 70m performance. Good mental stamina during simulated finals.",
        updatedAt: "2026-09-22T14:30:00.000Z",
      },
      {
        playerId: "p3",
        playerName: "Rohan Kulkarni",
        playerClub: "Thane Bullseye Guild",
        playerAge: 16,
        playerGender: "MALE",
        coachId: "c1",
        coachName: "Rajeshwar Sharma",
        fitnessScore: 78,
        skillScore: 7.5,
        attendancePercentage: 90,
        verdict: "STANDBY",
        remarks: "Great release technique, needs to improve core endurance for afternoon sessions.",
        updatedAt: "2026-09-22T14:30:00.000Z",
      },
      {
        playerId: "p4",
        playerName: "Sneha Deshmukh",
        playerClub: "Nagpur Arrow Sports",
        playerAge: 19,
        playerGender: "FEMALE",
        coachId: "c1",
        coachName: "Rajeshwar Sharma",
        fitnessScore: 84,
        skillScore: 8.2,
        attendancePercentage: 100,
        verdict: "SELECTED",
        remarks: "Solid form in high speed rounds. Recommended for mixed team.",
        updatedAt: "2026-09-22T14:30:00.000Z",
      },
      {
        playerId: "p5",
        playerName: "Kabir Khan",
        playerClub: "Nashik Bowmen Center",
        playerAge: 17,
        playerGender: "MALE",
        coachId: "c2",
        coachName: "Sunita Rao",
        fitnessScore: 85,
        skillScore: 8.0,
        attendancePercentage: 100,
        verdict: "SELECTED",
        remarks: "High shoulder stability and endurance. Fast recovery times.",
        updatedAt: "2026-09-22T15:00:00.000Z",
      },
      {
        playerId: "p6",
        playerName: "Ananya Joshi",
        playerClub: "Kolhapur Sports Hub",
        playerAge: 16,
        playerGender: "FEMALE",
        coachId: "c2",
        coachName: "Sunita Rao",
        fitnessScore: 74,
        skillScore: 7.2,
        attendancePercentage: 90,
        verdict: "STANDBY",
        remarks: "Slight fatigue in round 4, good attitude and coachable.",
        updatedAt: "2026-09-22T15:00:00.000Z",
      },
      {
        playerId: "p7",
        playerName: "Yashvardhan Shinde",
        playerClub: "Aurangabad Elite Club",
        playerAge: 18,
        playerGender: "MALE",
        coachId: "c2",
        coachName: "Sunita Rao",
        fitnessScore: 68,
        skillScore: 6.8,
        attendancePercentage: 85,
        verdict: "REJECTED",
        remarks: "Struggling with bow shoulder strain. Recommend rehab before next competition.",
        updatedAt: "2026-09-22T15:00:00.000Z",
      },
      {
        playerId: "p8",
        playerName: "Tanvi Sawant",
        playerClub: "Mumbai Archery Club",
        playerAge: 17,
        playerGender: "FEMALE",
        coachId: "c2",
        coachName: "Sunita Rao",
        fitnessScore: 82,
        skillScore: 8.1,
        attendancePercentage: 95,
        verdict: "SELECTED",
        remarks: "Passes all battery tests with distinction.",
        updatedAt: "2026-09-22T15:00:00.000Z",
      },
    ],
    createdAt: "2026-09-01T08:00:00.000Z",
    updatedAt: "2026-09-22T15:00:00.000Z",
  },
  {
    id: "camp-02",
    name: "Pre-National High Performance Conditioning Camp",
    sport: "Archery",
    category: "HIGH_PERFORMANCE_TRAINING",
    venue: "Mumbai University Ground Sports Facility",
    city: "Mumbai",
    state: "Maharashtra",
    startDate: "2026-10-10",
    endDate: "2026-10-22",
    status: "UPCOMING",
    description: "Elite training camp focusing on mental composure, aerodynamic arrow calibration, and simulated match pressure under floodlights.",
    maxCapacity: 20,
    totalAthletes: 6,
    coachesCount: 2,
    playerIds: ["p1", "p2", "p4", "p5", "p9", "p10"],
    coachAssignments: [
      {
        coachId: "c1",
        coachName: "Rajeshwar Sharma",
        coachSpecialization: "Head Coach & Technical Evaluator",
        assignedRole: "Head Coach",
        playerIds: ["p1", "p2", "p4"],
      },
      {
        coachId: "c3",
        coachName: "Vikram Malhotra",
        coachSpecialization: "Recurve Technical Specialist",
        assignedRole: "Technical Specialist",
        playerIds: ["p5", "p9", "p10"],
      },
    ],
    evaluations: [],
    createdAt: "2026-09-08T09:30:00.000Z",
    updatedAt: "2026-09-08T09:30:00.000Z",
  },
];

const LOCAL_STORAGE_KEY_CAMPS = "axeplay_camps_data_v1";
const LOCAL_STORAGE_KEY_COACHES = "axeplay_coaches_data_v1";

// State persistence helpers
function getStoredCamps(): CampEvent[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_CAMPS);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return INITIAL_CAMPS;
}

function getStoredCoaches(): Coach[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_COACHES);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return INITIAL_COACHES;
}

// In-memory bus for multi-component reactivity
type Listener = () => void;
const listeners = new Set<Listener>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

let cachedCamps: CampEvent[] = getStoredCamps();
let cachedCoaches: Coach[] = getStoredCoaches();

export const campsStore = {
  getCamps: (): CampEvent[] => cachedCamps,
  getCoaches: (): Coach[] => cachedCoaches,
  getPlayersPool: (): MockPlayer[] => INITIAL_PLAYERS,

  getCampById: (id: string): CampEvent | undefined => {
    return cachedCamps.find((c) => c.id === id);
  },

  addCoach: (newCoachData: Omit<Coach, "id" | "createdAt" | "assignedCampsCount">): Coach => {
    const newCoach: Coach = {
      ...newCoachData,
      id: `coach-${Date.now()}`,
      assignedCampsCount: 0,
      createdAt: new Date().toISOString(),
    };
    cachedCoaches = [newCoach, ...cachedCoaches];
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_COACHES, JSON.stringify(cachedCoaches));
    } catch {}
    emitChange();
    return newCoach;
  },

  createCamp: (payload: CreateCampPayload): CampEvent => {
    const coaches = cachedCoaches;
    const players = INITIAL_PLAYERS;

    // Resolve full assignments
    const assignments: CampCoachAssignment[] = payload.coachAssignments.map((a) => {
      const coachObj = coaches.find((c) => c.id === a.coachId);
      return {
        coachId: a.coachId,
        coachName: coachObj?.name || "Assigned Coach",
        coachSpecialization: coachObj?.specialization || "Evaluator",
        assignedRole: a.assignedRole || "Coach",
        playerIds: a.playerIds,
      };
    });

    // Initialize blank evaluations for assigned players
    const initialEvaluations: PlayerEvaluation[] = [];
    assignments.forEach((assignment) => {
      assignment.playerIds.forEach((pid) => {
        const pObj = players.find((p) => p.id === pid);
        initialEvaluations.push({
          playerId: pid,
          playerName: pObj?.name || `Athlete #${pid}`,
          playerClub: pObj?.club || "State Club",
          playerAge: pObj?.age,
          playerGender: pObj?.gender,
          coachId: assignment.coachId,
          coachName: assignment.coachName,
          fitnessScore: undefined,
          skillScore: undefined,
          attendancePercentage: 100,
          verdict: "PENDING",
          remarks: "",
          updatedAt: new Date().toISOString(),
        });
      });
    });

    const newCamp: CampEvent = {
      id: `camp-${Date.now()}`,
      name: payload.name,
      sport: payload.sport,
      category: payload.category,
      venue: payload.venue,
      city: payload.city,
      state: payload.state || "Maharashtra",
      startDate: payload.startDate,
      endDate: payload.endDate,
      status: "UPCOMING",
      description: payload.description,
      maxCapacity: payload.maxCapacity || payload.playerIds.length,
      totalAthletes: payload.playerIds.length,
      coachesCount: assignments.length,
      playerIds: payload.playerIds,
      coachAssignments: assignments,
      evaluations: initialEvaluations,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    cachedCamps = [newCamp, ...cachedCamps];
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CAMPS, JSON.stringify(cachedCamps));
    } catch {}
    emitChange();
    return newCamp;
  },

  updateCampStatus: (campId: string, status: CampEvent["status"]) => {
    cachedCamps = cachedCamps.map((camp) =>
      camp.id === campId ? { ...camp, status, updatedAt: new Date().toISOString() } : camp
    );
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CAMPS, JSON.stringify(cachedCamps));
    } catch {}
    emitChange();
  },

  updateCamp: (campId: string, payload: Partial<CreateCampPayload>): CampEvent | undefined => {
    let updatedCamp: CampEvent | undefined;
    cachedCamps = cachedCamps.map((camp) => {
      if (camp.id !== campId) return camp;

      const assignments: CampCoachAssignment[] = payload.coachAssignments
        ? payload.coachAssignments.map((a) => {
            const coachObj = cachedCoaches.find((c) => c.id === a.coachId);
            return {
              coachId: a.coachId,
              coachName: coachObj?.name || "Assigned Coach",
              coachSpecialization: coachObj?.specialization || "Evaluator",
              assignedRole: a.assignedRole || "Coach",
              playerIds: a.playerIds,
            };
          })
        : camp.coachAssignments;

      updatedCamp = {
        ...camp,
        ...payload,
        coachAssignments: assignments,
        updatedAt: new Date().toISOString(),
      };
      return updatedCamp;
    });
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CAMPS, JSON.stringify(cachedCamps));
    } catch {}
    emitChange();
    return updatedCamp;
  },

  deleteCamp: (campId: string) => {
    cachedCamps = cachedCamps.filter((camp) => camp.id !== campId);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CAMPS, JSON.stringify(cachedCamps));
    } catch {}
    emitChange();
  },

  updatePlayerEvaluation: (
    campId: string,
    playerId: string,
    evaluation: Partial<PlayerEvaluation>
  ) => {
    cachedCamps = cachedCamps.map((camp) => {
      if (camp.id !== campId) return camp;

      const existingIndex = camp.evaluations.findIndex((e) => e.playerId === playerId);
      let updatedEvals = [...camp.evaluations];

      if (existingIndex >= 0) {
        updatedEvals[existingIndex] = {
          ...updatedEvals[existingIndex],
          ...evaluation,
          updatedAt: new Date().toISOString(),
        };
      } else {
        const playerObj = INITIAL_PLAYERS.find((p) => p.id === playerId);
        const coachObj = cachedCoaches.find((c) => c.id === evaluation.coachId);
        updatedEvals.push({
          playerId,
          playerName: playerObj?.name || `Player ${playerId}`,
          playerClub: playerObj?.club,
          playerAge: playerObj?.age,
          playerGender: playerObj?.gender,
          coachId: evaluation.coachId || "c1",
          coachName: coachObj?.name || "Coach",
          verdict: "PENDING",
          ...evaluation,
          updatedAt: new Date().toISOString(),
        });
      }

      return {
        ...camp,
        evaluations: updatedEvals,
        updatedAt: new Date().toISOString(),
      };
    });

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CAMPS, JSON.stringify(cachedCamps));
    } catch {}
    emitChange();
  },

  bulkUpdateEvaluations: (campId: string, evaluations: PlayerEvaluation[]) => {
    cachedCamps = cachedCamps.map((camp) =>
      camp.id === campId
        ? { ...camp, evaluations, updatedAt: new Date().toISOString() }
        : camp
    );
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CAMPS, JSON.stringify(cachedCamps));
    } catch {}
    emitChange();
  },
};

// React Hook for dynamic auto-refresh across components
export function useCampsData() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setTick((t) => t + 1);
    listeners.add(handleUpdate);
    return () => {
      listeners.delete(handleUpdate);
    };
  }, []);

  return {
    camps: campsStore.getCamps(),
    coaches: campsStore.getCoaches(),
    playersPool: campsStore.getPlayersPool(),
    addCoach: campsStore.addCoach,
    createCamp: campsStore.createCamp,
    updateCamp: campsStore.updateCamp,
    updateCampStatus: campsStore.updateCampStatus,
    deleteCamp: campsStore.deleteCamp,
    updatePlayerEvaluation: campsStore.updatePlayerEvaluation,
    bulkUpdateEvaluations: campsStore.bulkUpdateEvaluations,
    getCampById: campsStore.getCampById,
  };
}
