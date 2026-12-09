import { z } from "zod";

export const createUserSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["ADMIN", "FEDERATION", "STATE", "PLAYER"]),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    phone: z.string().optional().or(z.literal("")),
    status: z.enum(["ACTIVE", "INACTIVE"]),
    federationId: z.string().optional().or(z.literal("")),
    stateId: z.string().optional().or(z.literal("")),
});

export type CreateUserFormValues = z.infer<typeof createUserSchema>;

export const editUserSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    phone: z.string().optional().or(z.literal("")),
    status: z.enum(["ACTIVE", "INACTIVE"]),
    role: z.enum(["ADMIN", "FEDERATION", "STATE", "PLAYER"]),
    federationId: z.string().optional().or(z.literal("")),
    stateId: z.string().optional().or(z.literal("")),
});

export type EditUserFormValues = z.infer<typeof editUserSchema>;
