// src/lib/react-query/query-keys.ts

export const QUERY_KEYS = {
  AUTH: {
    all: ["auth"] as const,
    me: () => [...QUERY_KEYS.AUTH.all, "me"] as const,
    session: () => [...QUERY_KEYS.AUTH.all, "session"] as const,
  },
  USERS: {
    all: ["users"] as const,
    lists: () => [...QUERY_KEYS.USERS.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...QUERY_KEYS.USERS.lists(), { filters }] as const,
    details: () => [...QUERY_KEYS.USERS.all, "detail"] as const,
    detail: (id: string) => [...QUERY_KEYS.USERS.details(), id] as const,
  },
  SPORTS: {
    all: ["sports"] as const,
    lists: () => [...QUERY_KEYS.SPORTS.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...QUERY_KEYS.SPORTS.lists(), { filters }] as const,
    details: () => [...QUERY_KEYS.SPORTS.all, "detail"] as const,
    detail: (id: string) => [...QUERY_KEYS.SPORTS.details(), id] as const,
  },
  EVENTS: {
    all: ["events"] as const,
    lists: () => [...QUERY_KEYS.EVENTS.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...QUERY_KEYS.EVENTS.lists(), { filters }] as const,
    details: () => [...QUERY_KEYS.EVENTS.all, "detail"] as const,
    detail: (id: string) => [...QUERY_KEYS.EVENTS.details(), id] as const,
  },
  FEDERATIONS: {
    all: ["federations"] as const,
    lists: () => [...QUERY_KEYS.FEDERATIONS.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...QUERY_KEYS.FEDERATIONS.lists(), { filters }] as const,
    details: () => [...QUERY_KEYS.FEDERATIONS.all, "detail"] as const,
    detail: (id: string) => [...QUERY_KEYS.FEDERATIONS.details(), id] as const,
  },
  STATES: {
    all: ["states"] as const,
    lists: () => [...QUERY_KEYS.STATES.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...QUERY_KEYS.STATES.lists(), { filters }] as const,
    details: () => [...QUERY_KEYS.STATES.all, "detail"] as const,
    detail: (id: string) => [...QUERY_KEYS.STATES.details(), id] as const,
  },
} as const;
