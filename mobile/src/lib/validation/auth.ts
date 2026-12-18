import { z } from "zod";

// shared rules
const email = z
  .string()
  .trim()
  .min(1, "Enter your email") // Cant be empty
  .email("Enter a valid email"); // @gmail.com

//Login form
export const loginSchema = z.object({
  email,
  //on login we only check if its empty (the server does the other work)
  password: z.string().min(1, "Enter your password"),
});

//Register Form
export const RegisterSchema = z
  .object({
    fullname: z
      .string()
      .trim()
      .min(2, "Enter your fullname")
      .max(60, "Name is too long"),
    email,
    //Creating a password
    password: z
      .string()
      .min(8, "Use atleast 8 characters")
      .regex(/[A-Za-z]/, "Include at least one letter") // at least one a–z / A–Z
      .regex(/\d/, "Include at least one number"), // at least one 0–9

    //Confirm Password
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  //Password must match
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Incorrect Password",
  });

//TypeScript made from the schemas
export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof RegisterSchema>;
