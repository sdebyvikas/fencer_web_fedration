// src/features/dashboard/dashboard.types.ts

export interface FederationSummaryReport {
    players: {
        total: number;
        active: number;
        athletes: number;
        nonAthletes: number;
    };
    athletes: {
        total: number;
        active: number;
        suspended: number;
        retired: number;
    };
    matches: {
        total: number;
        wins: number;
        losses: number;
        draws: number;
    };
    playersByState: Array<{
        stateId: string;
        stateName: string;
        count: number;
    }>;
}

export interface FederationReportFilterParams {
    from?: string;
    to?: string;
    stateId?: string;
}

// 📊 Admin Global Platform Summary Report (Matches Live Backend GET /reports/summary)
export interface AdminSummaryReport {
    sports?: {
        total: number;
        active: number;
    };
    events?: {
        total: number;
        active: number;
    };
    tournaments?: {
        total: number;
        upcoming: number;
    };
    states?: {
        total: number;
        active: number;
    };
    federations?: {
        total: number;
        active: number;
    };
    players?: {
        total: number;
    };
    athletes?: {
        total: number;
        direct: number;
        batteryTest: number;
    };
    matches?: {
        total: number;
        wins: number;
        losses: number;
        draws: number;
        quick: number;
        practice: number;
    };
}

export interface AdminReportFilterParams {
    from?: string;
    to?: string;
    federationId?: string;
    sportId?: string;
    stateId?: string;
}
