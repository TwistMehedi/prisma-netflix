import { z } from "zod";

export const formSchema = z.object({
  title: z
    .string()
    .min(5, { message: "Bug title must be at least 5 characters." })
    .max(32, { message: "Bug title must be at most 32 characters." }),
  description: z
    .string()
    .min(20, { message: "Description must be at least 20 characters." })
    .max(100, { message: "Description must be at most 100 characters." }),
   
});
