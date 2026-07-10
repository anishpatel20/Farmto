import { z } from "zod";

export const registerSchema = z.object({

    role: z.enum(["farmer", "buyer"], {
        errorMap: () => ({ message: "Please select a role" }),
    }),

    fullname: z
        .string()
        .min(1, "Full name is required")
        .min(3, "Full name must be at least 3 characters ")
        .max(50, "Full name is too long"),

    phone_number: z
        .string()
        .min(1, "Phone number is required")
        .regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),

    email: z
        .string()
        .min(1, "Email is required")
        .email("Enter a valid email address"),

    password: z
        .string()
        .min(1, "Password is required")
        .min(8, "Password must be at least 8 characters")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[0-9]/, "Password must contain at least one number"),

    confirm_password: z.string().min(1, "Please confirm your password"),


    remember: z
        .boolean()
        .refine((value) => value === true, {
            message: "You must agree to the Terms & Conditions",
        }),
})


    // after validation, check if password and confirm_password match, if match then return true else return false and show error message
    .refine((data) => data.password === data.confirm_password, {
        message: "Passwords do not match",
        path: ["confirm_password"],
    });
