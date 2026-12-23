
import { z } from "zod";

const taskFieldsSchema = z.object({
  title: z.string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(100),

  description: z.string()
    .trim()
    .max(1000)
    .optional(),

  status: z.enum([
    "todo",
    "in-progress",
    "completed",
  ]).optional(),

  priority: z.enum([
    "low",
    "medium",
    "high",
  ]).optional(),

  dueDate: z.coerce.date()
    .nullable()
    .optional(),

  tags: z.array(
    z.string().trim().min(1).max(30)
  ).max(10).optional(),
}).strict();

// Validation for creating a task
export const createTaskSchema = taskFieldsSchema;

// Validation for updating a task
export const updateTaskSchema = taskFieldsSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: "Provide at least one field to update" }
  );
