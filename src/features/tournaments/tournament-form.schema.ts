import { z } from "zod";

export const tournamentSchema = z
    .object({
        name: z.string().min(2, "Tournament name is required (min 2 characters)"),
        description: z.string().min(3, "Description is required (min 3 characters)"),
        venue: z.string().min(3, "Venue / Stadium location is required (min 3 characters)"),
        stateId: z.string().optional(),
        startDate: z.string().min(1, "Start date is required"),
        endDate: z.string().min(1, "End date is required"),
        registrationDeadline: z.string().optional(),
        status: z.enum(["DRAFT", "PUBLISHED", "ONGOING", "COMPLETED", "CANCELLED"]),
        level: z.enum(["NATIONAL", "STATE", "DISTRICT", "OPEN", "ZONAL", "INTERNATIONAL"]).optional(),
        prizePool: z.string().optional(),
        entryFee: z.string().optional(),
        maxParticipants: z.string().optional(),
        rules: z.string().optional(),
    })
    .refine(
        (data) => {
            if (!data.startDate || !data.endDate) return true;
            return new Date(data.endDate) >= new Date(data.startDate);
        },
        {
            message: "End date must be on or after start date",
            path: ["endDate"],
        }
    );

export type TournamentFormValues = z.infer<typeof tournamentSchema>;
