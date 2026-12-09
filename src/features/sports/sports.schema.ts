import { z } from "zod";

// 1. Add Sport Schema
export const addSportSchema = z.object({
    name: z.string().min(2, "Sport title must be at least 2 characters"),
    shortName: z
        .string()
        .min(1, "Short code required")
        .max(10, "Max 10 characters"),
    image: z.string().optional().or(z.literal("")),
    description: z.string().max(500, "Description max 500 chars").optional().or(z.literal("")),
    isActive: z.boolean(), // 👈 .default(true) hata diya taaki hook-form type mismatch na ho
});

export type AddSportFormValues = z.infer<typeof addSportSchema>;

// 2. Add Event Schema (Sports ke andar hone wale games/categories)
export const addEventSchema = z.object({
    sportId: z.string().min(1, "Please select a parent sport"),
    title: z.string().min(2, "Event title is required (e.g., Men's Singles 100m)"),
    format: z.enum(["INDIVIDUAL", "DOUBLES", "TEAM"]),
    resultType: z.enum(["SCORE", "TIME", "DISTANCE"]),
    gender: z.enum(["MALE", "FEMALE", "MIXED", "OPEN"]),
    unit: z.string().optional().or(z.literal("")),
    description: z.string().max(1000).optional().or(z.literal("")),
    isActive: z.boolean(), // 👈 .default(true) hata diya
});

export type AddEventFormValues = z.infer<typeof addEventSchema>;

export interface SportRecord {
    _id: string;
    id?: string;
    name: string;
    shortName: string;
    image?: string;
    description?: string;
    eventsCount?: number; // optional
    isActive: boolean;
    createdAt?: string;
}


export interface EventRecord {
    _id: string;
    sportId: string;
    sportName: string;
    title: string;
    format: "INDIVIDUAL" | "DOUBLES" | "TEAM";
    resultType: "SCORE" | "TIME" | "DISTANCE";
    gender: "MALE" | "FEMALE" | "MIXED" | "OPEN";
    unit?: string;
    description?: string;
    isActive: boolean;
    createdAt: string;
}
