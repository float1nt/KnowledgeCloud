import type { KnowledgeCard } from "../KnowledgeCard.js";

export interface CardRepository {
  findAll(): Promise<KnowledgeCard[]>;
  findById(id: string): Promise<KnowledgeCard | undefined>;
}
