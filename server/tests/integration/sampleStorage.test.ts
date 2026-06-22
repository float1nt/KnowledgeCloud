import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { JsonCardRepository } from "../../src/models/repositories/JsonCardRepository.js";
import { JsonDocumentRepository } from "../../src/models/repositories/JsonDocumentRepository.js";
import { FileStorageService } from "../../src/services/FileStorageService.js";
import { HtmlTocService } from "../../src/services/HtmlTocService.js";

const storageRoot = resolve(process.cwd(), "../storage");

describe("sample storage", () => {
  it("provides one readable document per HTML module", async () => {
    const repository = new JsonDocumentRepository(storageRoot);
    const modules = await Promise.all([
      repository.findByModule("papers"),
      repository.findByModule("work-summaries"),
      repository.findByModule("courses")
    ]);

    expect(modules.every((documents) => documents.length >= 1)).toBe(true);

    const paper = modules[0][0];
    const files = new FileStorageService(storageRoot);
    const html = await files.readText(files.resolveMetadataPath(paper.htmlPath));
    expect(html).toContain("./assets/architecture.svg");
    expect(new HtmlTocService().process(html).toc.length).toBeGreaterThan(1);
  });

  it("provides Markdown tip cards", async () => {
    const cards = await new JsonCardRepository(storageRoot).findAll();
    expect(cards.length).toBeGreaterThanOrEqual(2);
    expect(cards.every((card) => card.contentFormat === "markdown")).toBe(true);
  });
});
