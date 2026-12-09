// src/features/dashboard/dashboard.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import {
    FederationSummaryReport,
    FederationReportFilterParams,
    AdminSummaryReport,
    AdminReportFilterParams,
} from "./dashboard.types";

export const federationDashboardApi = {
    // GET /api/v1/federation/reports/summary
    getSummaryReport(params?: FederationReportFilterParams) {
        return apiClient.get<ApiResponse<FederationSummaryReport>>(
            API_ENDPOINTS.FEDERATION_PORTAL.REPORTS.SUMMARY,
            { params }
        );
    },
};

export const adminDashboardApi = {
    // GET /api/v1/reports/summary (Admin Platform-wide)
    getPlatformSummary(params?: AdminReportFilterParams) {
        return apiClient.get<ApiResponse<AdminSummaryReport>>(
            API_ENDPOINTS.REPORTS.SUMMARY,
            { params }
        );
    },
};
