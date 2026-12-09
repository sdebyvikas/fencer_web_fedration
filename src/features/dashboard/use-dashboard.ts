// src/features/dashboard/use-dashboard.ts
import { useQuery } from "@tanstack/react-query";
import { federationDashboardApi, adminDashboardApi } from "./dashboard.api";
import { FederationReportFilterParams, AdminReportFilterParams } from "./dashboard.types";

export const DASHBOARD_QUERY_KEYS = {
    FEDERATION_SUMMARY: (params?: FederationReportFilterParams) => ["federation-summary", params] as const,
    ADMIN_SUMMARY: (params?: AdminReportFilterParams) => ["admin-platform-summary", params] as const,
};

// 1. Federation Scoped Report Hook
export const useFederationSummaryReport = (params?: FederationReportFilterParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: DASHBOARD_QUERY_KEYS.FEDERATION_SUMMARY(params),
        queryFn: async () => {
            const response = await federationDashboardApi.getSummaryReport(params);
            return response.data;
        },
        enabled,
        staleTime: 60 * 1000,
    });
};

// 2. Admin Platform-wide Report Hook
export const useAdminSummaryReport = (params?: AdminReportFilterParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: DASHBOARD_QUERY_KEYS.ADMIN_SUMMARY(params),
        queryFn: async () => {
            const response = await adminDashboardApi.getPlatformSummary(params);
            return response.data;
        },
        enabled,
        staleTime: 60 * 1000,
    });
};
