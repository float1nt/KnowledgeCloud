import type { KnowledgeCard } from "../models/KnowledgeCard.js";
import type { KnowledgeDocument } from "../models/KnowledgeDocument.js";
import type { ModuleType } from "../models/ModuleType.js";
import type { CardRepository } from "../models/repositories/CardRepository.js";
import type { DocumentRepository } from "../models/repositories/DocumentRepository.js";

const documentModules = ["papers", "work-summaries", "courses"] as const;

type SearchItem = {
  id: string;
  title: string;
  keywords: string[];
  score: number;
  status: "available" | "unavailable";
  updatedAt: string;
};

export type SearchGroup = {
  module: ModuleType;
  total: number;
  items: SearchItem[];
};

function normalize(value: string) {
  return value.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

function terms(query: string) {
  return normalize(query).split(" ").filter(Boolean);
}

function scoreFields(queryTerms: string[], fields: Array<[string, number]>) {
  if (queryTerms.length === 0) return 1;
  const normalized = fields.map(([value, weight]) => [normalize(value), weight] as const);
  if (!queryTerms.every((term) => normalized.some(([value]) => value.includes(term)))) {
    return 0;
  }
  return queryTerms.reduce(
    (score, term) =>
      score + Math.max(...normalized.map(([value, weight]) => (value.includes(term) ? weight : 0))),
    0
  );
}

function documentScore(document: KnowledgeDocument, queryTerms: string[]) {
  return scoreFields(queryTerms, [
    [document.title, 5],
    [document.keywords.join(" "), 3],
    [document.summary, 2],
    [document.authors?.join(" ") ?? "", 2],
    [document.source ?? "", 1]
  ]);
}

function cardScore(card: KnowledgeCard, queryTerms: string[]) {
  return scoreFields(queryTerms, [
    [card.title, 5],
    [card.tags.join(" "), 3],
    [card.summary, 2],
    [card.scenario, 2],
    [card.content, 1]
  ]);
}

export class SearchService {
  constructor(
    private readonly documents: DocumentRepository,
    private readonly cards: CardRepository
  ) {}

  async search(query: string, scope: ModuleType | "all"): Promise<SearchGroup[]> {
    const queryTerms = terms(query);
    const groups: SearchGroup[] = [];

    for (const module of documentModules) {
      if (scope !== "all" && scope !== module) continue;
      const items = (await this.documents.findByModule(module))
        .map((document) => ({ document, score: documentScore(document, queryTerms) }))
        .filter(({ score }) => score > 0)
        .map(({ document, score }) => ({
          id: document.id,
          title: document.title,
          keywords: document.keywords,
          score,
          status: document.status,
          updatedAt: document.updatedAt
        }))
        .sort((left, right) => right.score - left.score || Date.parse(right.updatedAt) - Date.parse(left.updatedAt) || left.id.localeCompare(right.id));

      if (items.length > 0) groups.push({ module, total: items.length, items });
    }

    if (scope === "all" || scope === "tips") {
      const items = (await this.cards.findAll())
        .map((card) => ({ card, score: cardScore(card, queryTerms) }))
        .filter(({ score }) => score > 0)
        .map(({ card, score }) => ({
          id: card.id,
          title: card.title,
          keywords: card.tags,
          score,
          status: "available" as const,
          updatedAt: card.updatedAt
        }))
        .sort((left, right) => right.score - left.score || Date.parse(right.updatedAt) - Date.parse(left.updatedAt) || left.id.localeCompare(right.id));
      if (items.length > 0) groups.push({ module: "tips", total: items.length, items });
    }

    return groups;
  }
}
