import { describe, expect, it } from "vitest";
import type { KnowledgeCard } from "../../src/models/KnowledgeCard.js";
import type { KnowledgeDocument } from "../../src/models/KnowledgeDocument.js";
import type { CardRepository } from "../../src/models/repositories/CardRepository.js";
import type { DocumentRepository } from "../../src/models/repositories/DocumentRepository.js";
import { CardService } from "../../src/services/CardService.js";
import { DocumentService } from "../../src/services/DocumentService.js";
import { HtmlTocService } from "../../src/services/HtmlTocService.js";
import { SearchService } from "../../src/services/SearchService.js";

const documents: KnowledgeDocument[] = [
  {
    id: "paper-001",
    title: "Transformer Attention Guide",
    summary: "Attention architecture",
    keywords: ["Transformer", "Attention"],
    htmlPath: "storage/papers/documents/paper-001/index.html",
    assetDir: "storage/papers/documents/paper-001/assets",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
    status: "available"
  }
];

const cards: KnowledgeCard[] = [
  {
    id: "tip-001",
    title: "定位慢接口",
    summary: "拆分接口性能耗时",
    contentFormat: "markdown",
    content: "## 步骤\n记录日志",
    tags: ["性能", "日志"],
    scenario: "接口性能下降",
    difficulty: "beginner",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  }
];

const documentRepository: DocumentRepository = {
  async findByModule(module) {
    return module === "papers" ? documents : [];
  },
  async findById(module, id) {
    return module === "papers"
      ? documents.find((document) => document.id === id)
      : undefined;
  }
};

const cardRepository: CardRepository = {
  async findAll() {
    return cards;
  },
  async findById(id) {
    return cards.find((card) => card.id === id);
  }
};

describe("domain services", () => {
  it("returns a stable content URL for document details", async () => {
    const service = new DocumentService(documentRepository);

    await expect(service.getById("papers", "paper-001")).resolves.toMatchObject({
      id: "paper-001",
      contentUrl: "/content/papers/paper-001/"
    });
  });

  it("searches all terms and groups global results by module", async () => {
    const service = new SearchService(documentRepository, cardRepository);

    const result = await service.search("transformer attention", "all");

    expect(result).toEqual([
      expect.objectContaining({
        module: "papers",
        total: 1,
        items: [expect.objectContaining({ id: "paper-001" })]
      })
    ]);
    await expect(service.search("transformer missing", "all")).resolves.toEqual([]);
  });

  it("loads a Markdown tip detail", async () => {
    await expect(new CardService(cardRepository).getById("tip-001")).resolves.toMatchObject({
      id: "tip-001",
      contentFormat: "markdown"
    });
  });

  it("adds stable heading anchors and builds a nested TOC", () => {
    const service = new HtmlTocService();
    const result = service.process(`
      <html><body>
        <h1>Title</h1>
        <h2>Core Idea</h2>
        <h3 id="details">Details</h3>
        <h2>Conclusion</h2>
      </body></html>
    `);

    expect(result.html).toContain('id="core-idea"');
    expect(result.toc).toEqual([
      {
        id: "core-idea",
        title: "Core Idea",
        level: 2,
        children: [{ id: "details", title: "Details", level: 3, children: [] }]
      },
      { id: "conclusion", title: "Conclusion", level: 2, children: [] }
    ]);
  });
});
