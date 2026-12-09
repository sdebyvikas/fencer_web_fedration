// src/lib/api/endpoints.ts

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    REFRESH: "/auth/refresh",
    REFRESH_TOKEN: "/auth/refresh",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
  USERS: {
    LIST: "/users",
    CREATE: "/users",
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
    DETAILS: (id: string) => `/users/${id}`,
  },
  // 🏢 1. FEDERATIONS ENDPOINTS
  FEDERATIONS: {
    LIST: "/federations",
    CREATE: "/federations",
    UPDATE: (id: string) => `/federations/${id}`,
    DELETE: (id: string) => `/federations/${id}`,
    DETAILS: (id: string) => `/federations/${id}`,
    TOGGLE_STATUS: (id: string) => `/federations/${id}/status`,
  },
  // 🏆 2. SPORTS ENDPOINTS
  SPORTS: {
    LIST: "/sports",
    CREATE: "/sports",
    UPDATE: (id: string) => `/sports/${id}`,
    DELETE: (id: string) => `/sports/${id}`,
    DETAILS: (id: string) => `/sports/${id}`,
  },
  // EVENTS / CATEGORIES ENDPOINTS
  EVENTS: {
    LIST: (sportId?: string) =>
      sportId ? `/sports/${sportId}/events` : "/events",
    CREATE: "/events",
    UPDATE: (id: string) => `/events/${id}`,
    DELETE: (id: string) => `/events/${id}`,
  },
  // 📊 PLATFORM-WIDE ADMIN REPORTS
  REPORTS: {
    SUMMARY: "/reports/summary",
  },

  // 🏛️ STATES (ADMIN CATALOG)
  STATES: {
    LIST: "/states",
    CREATE: "/states",
    UPDATE: (id: string) => `/states/${id}`,
    DELETE: (id: string) => `/states/${id}`,
    DETAILS: (id: string) => `/states/${id}`,
    USERS: (id: string) => `/states/${id}/users`,
  },

  // 🏆 TOURNAMENTS (PUBLIC CATALOG)
  TOURNAMENTS: {
    LIST: "/tournaments",
    DETAILS: (id: string) => `/tournaments/${id}`,
  },

  // 📁 UPLOADS
  UPLOADS: {
    IMAGE: "/uploads/image",
  },

  // FEDERATION PORTAL (SCOPED) ENDPOINTS
  FEDERATION_PORTAL: {
    ME: "/federation/me",
    PLAYERS: {
      LIST: "/federation/players",
      DETAILS: (id: string) => `/federation/players/${id}`,
      SET_STATUS: (id: string) => `/federation/players/${id}`,
    },
    ATHLETES: {
      LIST: "/federation/athletes",
      DETAILS: (id: string) => `/federation/athletes/${id}`,
      CREATE: "/federation/athletes",
      BULK: "/federation/athletes/bulk",
      UPDATE: (id: string) => `/federation/athletes/${id}`,
    },
    TOURNAMENTS: {
      LIST: "/federation/tournaments",
      DETAILS: (id: string) => `/federation/tournaments/${id}`,
      CREATE: "/federation/tournaments",
      UPDATE: (id: string) => `/federation/tournaments/${id}`,
      DELETE: (id: string) => `/federation/tournaments/${id}`,
    },
    MATCHES: {
      LIST: "/federation/matches",
      DETAILS: (id: string) => `/federation/matches/${id}`,
    },
    CLUBS: {
      LIST: "/federation/clubs",
      DETAILS: (id: string) => `/federation/clubs/${id}`,
    },
    SCHOOLS: {
      LIST: "/federation/schools",
      DETAILS: (id: string) => `/federation/schools/${id}`,
    },
    REPORTS: {
      SUMMARY: "/federation/reports/summary",
    },
  },

  // 📍 STATE PORTAL (SCOPED) ENDPOINTS
  STATE_PORTAL: {
    ME: "/state/me",
    PLAYERS: {
      LIST: "/state/players",
      DETAILS: (id: string) => `/state/players/${id}`,
    },
    ATHLETES: {
      LIST: "/state/athletes",
      DETAILS: (id: string) => `/state/athletes/${id}`,
    },
    MATCHES: {
      LIST: "/state/matches",
      DETAILS: (id: string) => `/state/matches/${id}`,
    },
    REPORTS: {
      SUMMARY: "/state/reports/summary",
    },
    COACHES: {
      LIST: "/state/coaches",
      CREATE: "/state/coaches",
      DETAILS: (id: string) => `/state/coaches/${id}`,
      UPDATE: (id: string) => `/state/coaches/${id}`,
      DELETE: (id: string) => `/state/coaches/${id}`,
    },
    CAMPS: {
      LIST: "/state/camps",
      CREATE: "/state/camps",
      DETAILS: (id: string) => `/state/camps/${id}`,
      UPDATE: (id: string) => `/state/camps/${id}`,
      DELETE: (id: string) => `/state/camps/${id}`,
      ATHLETES: (id: string) => `/state/camps/${id}/athletes`,
      COACHES: (id: string) => `/state/camps/${id}/coaches`,
      EVALUATIONS: (id: string) => `/state/camps/${id}/evaluations`,
      EVALUATION_SINGLE: (id: string, athleteId: string) =>
        `/state/camps/${id}/evaluations/${athleteId}`,
    },
    CLUBS: {
      LIST: "/state/clubs",
      CREATE: "/state/clubs",
      DETAILS: (id: string) => `/state/clubs/${id}`,
      UPDATE: (id: string) => `/state/clubs/${id}`,
      DELETE: (id: string) => `/state/clubs/${id}`,
    },
    DSO: {
      LIST: "/state/dso",
      CREATE: "/state/dso",
      DETAILS: (id: string) => `/state/dso/${id}`,
      UPDATE: (id: string) => `/state/dso/${id}`,
      DELETE: (id: string) => `/state/dso/${id}`,
    },
    SCHOOLS: {
      LIST: "/state/schools",
      CREATE: "/state/schools",
      DETAILS: (id: string) => `/state/schools/${id}`,
      UPDATE: (id: string) => `/state/schools/${id}`,
      DELETE: (id: string) => `/state/schools/${id}`,
    },
    SUB_UNITS: {
      LIST: "/state/sub-units",
      DELETE: (role: string, id: string) => `/state/sub-units/${role}/${id}`,
    },
    APPROVALS: {
      LIST: "/state/approvals",
      CREATE: "/state/approvals",
      DETAILS: (id: string) => `/state/approvals/${id}`,
      UPDATE: (id: string) => `/state/approvals/${id}`,
      DELETE: (id: string) => `/state/approvals/${id}`,
      DECISION: (id: string) => `/state/approvals/${id}/decision`,
    },
  },

  // 🏛️ DSO PORTAL (SCOPED) ENDPOINTS
  DSO_PORTAL: {
    ME: "/dso/me",
  },

  // 🏸 CLUB PORTAL (SCOPED) ENDPOINTS
  CLUB_PORTAL: {
    ME: "/club/me",
  },

  // 🏫 SCHOOL PORTAL (SCOPED) ENDPOINTS
  SCHOOL_PORTAL: {
    ME: "/school/me",
    STUDENTS: {
      LIST: "/school/students",
      CREATE: "/school/students",
      DETAILS: (id: string) => `/school/students/${id}`,
      UPDATE: (id: string) => `/school/students/${id}`,
      DELETE: (id: string) => `/school/students/${id}`,
    },
  },
} as const;
