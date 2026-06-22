import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { AppError } from "../../errors/AppError.js";
import { knowledgeCardSchema, type KnowledgeCard } from "../KnowledgeCard.js";
import type { CardRepository } from "./CardRepository.js";

const cardListSchema = z.array(knowledgeCardSchema);

export class JsonCardRepository implements CardRepository {
  constructor(private readonly storageRoot: string) {}

  async findAll(): Promise<KnowledgeCard[]> {
    const path = join(this.storageRoot, "tips", "cards.json");
    let parsed: unknown;
    try {
      parsed = JSON.parse(await readFile(path, "utf8"));
    } catch (error) {
      throw new AppError("METADATA_PARSE_FAILED", "Invalid tips metadata", 500, error);
    }

    const result = cardListSchema.safeParse(parsed);
    if (!result.success) {
      throw new AppError("METADATA_PARSE_FAILED", "Invalid tips metadata", 500, result.error);
    }

    const ids = new Set<string>();
    for (const card of result.data) {
      if (ids.has(card.id)) {
        throw new AppError("METADATA_CONFLICT", `Duplicate card ID: ${card.id}`, 409);
      }
      ids.add(card.id);
    }

    return [...result.data].sort(
      (left, right) =>
        Date.parse(right.updatedAt) - Date.parse(left.updatedAt) ||
        left.id.localeCompare(right.id)
    );
  }

  async findById(id: string): Promise<KnowledgeCard | undefined> {
    return (await this.findAll()).find((card) => card.id === id);
  }
}
