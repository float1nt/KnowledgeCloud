import { z } from "zod";

export const knowledgeCardSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  contentFormat: z.literal("markdown"),
  content: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
  scenario: z.string().default(""),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  steps: z.array(z.string()).optional(),
  notes: z.array(z.string()).optional(),
  example: z.string().optional(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true })
});

export type KnowledgeCard = z.infer<typeof knowledgeCardSchema>;
