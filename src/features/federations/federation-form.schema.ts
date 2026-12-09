import { z } from "zod";

export const addFederationSchema = z.object({
    name: z.string().min(3, "Federation name must be at least 3 characters"),
    code: z
        .string()
        .min(2, "Code must be at least 2 characters")
        .max(10, "Max 10 characters"),
    sportId: z.string().min(1, "Please select a sport discipline"),
    portalUrl: z.string().optional().or(z.literal("")),
    logo: z.string().optional().or(z.literal("")),
    description: z.string().min(5, "Description must be at least 5 characters"),
    contactEmail: z.string().email("Please enter a valid official email address"),
    contactPhone: z.string().min(8, "Please enter a valid contact phone number"),
    isActive: z.boolean(), // 👈 .default(true) hata diya taaki hook-form resolver type match ho
    admin: z.object({
        firstName: z.string().min(2, "First name is required"),
        lastName: z.string().min(2, "Last name is required"),
        email: z.string().email("Please enter a valid admin login email"),
        password: z
            .string()
            .min(6, "Password must be at least 6 characters")
            .optional()
            .or(z.literal("")),
    }),
});

export type AddFederationFormValues = z.infer<typeof addFederationSchema>;
