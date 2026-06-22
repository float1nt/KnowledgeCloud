import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { AppError } from "../../errors/AppError.js";
import {
  knowledgeDocumentSchema,
  type KnowledgeDocument
} from "../KnowledgeDocument.js";
import type { DocumentModule } from "../ModuleType.js";
import type { DocumentRepository } from "./DocumentRepository.js";

const documentListSchema = z.array(knowledgeDocumentSchema);

export class JsonDocumentRepository implements DocumentRepository {
  constructor(private readonly storageRoot: string) {}

  async findByModule(module: DocumentModule): Promise<KnowledgeDocument[]> {
    const path = join(this.storageRoot, module, "metadata.json");
    let raw: string;
    try {
      raw = await readFile(path, "utf8");
    } catch (error) {
      throw new AppError("METADATA_PARSE_FAILED", `Cannot read ${module} metadata`, 500, error);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      throw new AppError("METADATA_PARSE_FAILED", `Invalid ${module} metadata`, 500, error);
    }

    const result = documentListSchema.safeParse(parsed);
    if (!result.success) {
      throw new AppError("METADATA_PARSE_FAILED", `Invalid ${module} metadata`, 500, result.error);
    }

    const ids = new Set<string>();
    for (const document of result.data) {
      if (ids.has(document.id)) {
        throw new AppError("METADATA_CONFLICT", `Duplicate document ID: ${document.id}`, 409);
      }
      ids.add(document.id);
    }

    return [...result.data].sort(
      (left, right) =>
        Date.parse(right.updatedAt) - Date.parse(left.updatedAt) ||
        left.id.localeCompare(right.id)
    );
  }

  async findById(
    module: DocumentModule,
    id: string
  ): Promise<KnowledgeDocument | undefined> {
    return (await this.findByModule(module)).find((document) => document.id === id);
  }
}
