import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../../src/app.js";

let storageRoot: string;

beforeEach(async () => {
  storageRoot = await mkdtemp(join(tmpdir(), "knowledge-cloud-api-"));
  const documentRoot = join(storageRoot, "papers", "documents", "paper-001");
  await mkdir(join(documentRoot, "assets"), { recursive: true });
  await mkdir(join(storageRoot, "work-summaries"), { recursive: true });
  await mkdir(join(storageRoot, "courses"), { recursive: true });
  await mkdir(join(storageRoot, "tips"), { recursive: true });

  await writeFile(
    join(storageRoot, "papers", "metadata.json"),
    JSON.stringify([
      {
        id: "paper-001",
        title: "Attention Research",
        summary: "Transformer attention",
        keywords: ["Transformer", "Attention"],
        htmlPath: "storage/papers/documents/paper-001/index.html",
        assetDir: "storage/papers/documents/paper-001/assets",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-02-01T00:00:00.000Z"
      }
    ])
  );
  await writeFile(join(storageRoot, "work-summaries", "metadata.json"), "[]");
  await writeFile(join(storageRoot, "courses", "metadata.json"), "[]");
  await writeFile(join(storageRoot, "tips", "cards.json"), "[]");
  await writeFile(
    join(documentRoot, "index.html"),
    '<!doctype html><html><body><h1>Attention</h1><h2>Core Idea</h2><img src="./assets/diagram.svg" alt="Diagram"></body></html>'
  );
  await writeFile(
    join(documentRoot, "assets", "diagram.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="#8b6f47"/></svg>'
  );
});

describe("v0.1 API", () => {
  it("returns document cards and request metadata", async () => {
    const response = await request(createApp({ storageRoot })).get(
      "/api/v1/documents/papers"
    );

    expect(response.status).toBe(200);
    expect(response.body.data[0]).toMatchObject({
      id: "paper-001",
      title: "Attention Research",
      keywords: ["Transformer", "Attention"]
    });
    expect(response.body.meta.requestId).toBeTypeOf("string");
  });

  it("returns grouped global search results", async () => {
    const response = await request(createApp({ storageRoot })).get(
      "/api/v1/search?q=attention&scope=all"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.groups[0]).toMatchObject({
      module: "papers",
      total: 1
    });
  });

  it("serves processed HTML, assets, and TOC", async () => {
    const app = createApp({ storageRoot });
    const [html, asset, toc] = await Promise.all([
      request(app).get("/content/papers/paper-001/"),
      request(app).get("/content/papers/paper-001/assets/diagram.svg"),
      request(app).get("/api/v1/documents/papers/paper-001/toc")
    ]);

    expect(html.status).toBe(200);
    expect(html.text).toContain('id="core-idea"');
    expect(html.headers["content-security-policy"]).toContain("script-src 'none'");
    expect(asset.status).toBe(200);
    expect(asset.headers["content-type"]).toContain("image/svg+xml");
    expect(toc.body.data.toc[0]).toMatchObject({ id: "core-idea", level: 2 });
  });

  it("rejects invalid modules and missing documents without leaking paths", async () => {
    const app = createApp({ storageRoot });
    const invalid = await request(app).get("/api/v1/documents/not-a-module");
    const missing = await request(app).get("/api/v1/documents/papers/missing");

    expect(invalid.status).toBe(400);
    expect(invalid.body.error.code).toBe("INVALID_REQUEST");
    expect(missing.status).toBe(404);
    expect(missing.body.error.code).toBe("DOCUMENT_NOT_FOUND");
    expect(JSON.stringify(missing.body)).not.toContain(storageRoot);
  });
});
