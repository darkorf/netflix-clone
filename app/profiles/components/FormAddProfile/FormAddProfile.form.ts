import { z } from "zod";

export const formSchema = z.object({
  profileName: z.string().min(2).max(50),
  avatarUrl: z.enum([
    "/profiles/profile-1.webp",
    "/profiles/profile-2.webp",
    "/profiles/profile-3.webp",
    "/profiles/profile-4.webp",
    "/profiles/profile-5.webp",
    "/profiles/profile-6.webp",
    "/profiles/profile-7.webp",
  ]),
});
