import { z } from "zod";

export const knowledgeDocumentSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().default(""),
  keywords: z.array(z.string().min(1)).default([]),
  authors: z.array(z.string()).optional(),
  source: z.string().optional(),
  htmlPath: z.string().min(1),
  assetDir: z.string().min(1),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  status: z.enum(["available", "unavailable"]).default("available")
});

export type KnowledgeDocument = z.infer<typeof knowledgeDocumentSchema>;
