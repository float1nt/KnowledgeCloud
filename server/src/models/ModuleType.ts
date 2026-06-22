import { z } from "zod";

export const moduleTypeSchema = z.enum([
  "papers",
  "work-summaries",
  "tips",
  "courses"
]);

export const documentModuleSchema = z.enum([
  "papers",
  "work-summaries",
  "courses"
]);

export type ModuleType = z.infer<typeof moduleTypeSchema>;
export type DocumentModule = z.infer<typeof documentModuleSchema>;
