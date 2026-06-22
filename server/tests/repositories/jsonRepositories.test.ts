import { mkdtemp, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { JsonCardRepository } from "../../src/models/repositories/JsonCardRepository.js";
import { JsonDocumentRepository } from "../../src/models/repositories/JsonDocumentRepository.js";

async function createStorage() {
  const root = await mkdtemp(join(tmpdir(), "knowledge-cloud-"));
  await mkdir(join(root, "papers"), { recursive: true });
  await mkdir(join(root, "tips"), { recursive: true });
  return root;
}

describe("JSON repositories", () => {
  it("loads documents in stable updatedAt descending order", async () => {
    const root = await createStorage();
    await writeFile(
      join(root, "papers", "metadata.json"),
      JSON.stringify([
        {
          id: "paper-old",
          title: "Old paper",
          summary: "Old",
          keywords: ["history"],
          htmlPath: "storage/papers/documents/paper-old/index.html",
          assetDir: "storage/papers/documents/paper-old/assets",
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z"
        },
        {
          id: "paper-new",
          title: "New paper",
          summary: "New",
          keywords: ["attention"],
          htmlPath: "storage/papers/documents/paper-new/index.html",
          assetDir: "storage/papers/documents/paper-new/assets",
          createdAt: "2026-02-01T00:00:00.000Z",
          updatedAt: "2026-02-01T00:00:00.000Z"
        }
      ])
    );

    const repository = new JsonDocumentRepository(root);
    const documents = await repository.findByModule("papers");

    expect(documents.map((document) => document.id)).toEqual([
      "paper-new",
      "paper-old"
    ]);
  });

  it("rejects duplicate document IDs", async () => {
    const root = await createStorage();
    const document = {
      id: "paper-duplicate",
      title: "Duplicate",
      summary: "Duplicate",
      keywords: ["duplicate"],
      htmlPath: "storage/papers/documents/paper-duplicate/index.html",
      assetDir: "storage/papers/documents/paper-duplicate/assets",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z"
    };
    await writeFile(
      join(root, "papers", "metadata.json"),
      JSON.stringify([document, document])
    );

    await expect(
      new JsonDocumentRepository(root).findByModule("papers")
    ).rejects.toMatchObject({ code: "METADATA_CONFLICT" });
  });

  it("loads Markdown knowledge cards", async () => {
    const root = await createStorage();
    await writeFile(
      join(root, "tips", "cards.json"),
      JSON.stringify([
        {
          id: "tip-001",
          title: "定位慢接口",
          summary: "拆分耗时",
          contentFormat: "markdown",
          content: "## 步骤\n\n记录耗时。",
          tags: ["性能"],
          scenario: "接口变慢",
          difficulty: "beginner",
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z"
        }
      ])
    );

    const cards = await new JsonCardRepository(root).findAll();

    expect(cards[0]).toMatchObject({
      id: "tip-001",
      contentFormat: "markdown"
    });
  });
});
