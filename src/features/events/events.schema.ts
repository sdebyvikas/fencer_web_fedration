import { z } from "zod";

export const eventFormSchema = z.object({
    sportId: z.string().min(1, "Please select a parent sport"),
    title: z
        .string()
        .min(2, "Event title must be at least 2 characters")
        .max(120, "Title cannot exceed 120 characters"),
    format: z.enum(["INDIVIDUAL", "DOUBLES", "TEAM"]),
    resultType: z.enum(["SCORE", "TIME", "DISTANCE"]),
    gender: z.enum(["MALE", "FEMALE", "MIXED", "OPEN"]),
    unit: z.string().optional().or(z.literal("")),
    description: z.string().max(1000, "Description max 1000 characters").optional().or(z.literal("")),
    isActive: z.boolean(),
});

export type EventFormValues = z.infer<typeof eventFormSchema>;
