export type FencerGender = "MALE" | "FEMALE";
export type FencerVerificationStatus = "PENDING" | "VERIFIED" | "REJECTED";
export type FencerApprovalStatus = "PENDING" | "APPROVED" | "REJECTED";
export type FencerStatus =
  "PENDING" | "VERIFIED" | "REJECTED" | "APPROVED" | "BLOCKED" | "MIGRATED";

export interface Fencer {
  id: string;
  name: string;
  email: string;
  phone: string;
  username: string;
  gender: FencerGender;
  association: string;
  registeredAt: string;
  status: FencerStatus;
  verificationStatus: FencerVerificationStatus;
  approvalStatus: FencerApprovalStatus;
  isBlocked: boolean;
  isMigrated: boolean;
}

export interface FencerFilters {
  name: string;
  gender: FencerGender | "";
  status: FencerStatus | "";
}
