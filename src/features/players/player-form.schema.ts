import { z } from "zod";

// 1. Zod Schema: Promote Existing Player to Athlete
export const promotePlayerSchema = z.object({
    playerId: z.string().min(1, "Please select a registered player"),
    source: z.enum(["FEDERATION_DIRECT", "BATTERY_TEST"]),
    notes: z.string().min(2, "Endorsement notes are required (e.g. State medalist, battery score)"),
});

export type PromotePlayerFormValues = z.infer<typeof promotePlayerSchema>;

// 2. Zod Schema: Register Brand New Player & Athlete
export const newAthleteSchema = z.object({
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email address"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[a-z]/, "Must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Must contain at least one uppercase letter"),
    stateId: z.string().min(1, "Please select a state association"),
    gender: z.enum(["MALE", "FEMALE", "OPEN", "MIXED"]),
    dob: z.string().min(4, "Date of birth is required (YYYY-MM-DD)"),
    fatherName: z.string().min(1, "Father's name is required"),
    motherName: z.string().min(1, "Mother's name is required"),
    address: z.string().min(3, "Address is required"),
    city: z.string().min(2, "City is required"),
    pincode: z
        .string()
        .regex(/^[1-9][0-9]{5}$/, "PIN code must be a valid 6-digit number (e.g. 560001)"),
    aadhaarNumber: z
        .string()
        .regex(/^\d{12}$/, "Aadhaar must be exactly 12 digits"),
    source: z.enum(["FEDERATION_DIRECT", "BATTERY_TEST"]),
    notes: z.string().min(2, "Selection notes are required (e.g. Passed battery test)"),
});

export type NewAthleteFormValues = z.infer<typeof newAthleteSchema>;
