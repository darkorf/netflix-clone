import { object, string } from "zod";

export const signInSchema = object({
  email: string()
    .min(1, "Email is required") // Usamos min(1) para marcar que es obligatorio
    .email("Invalid email address"),
  password: string().min(1, "Password is required"),
});
