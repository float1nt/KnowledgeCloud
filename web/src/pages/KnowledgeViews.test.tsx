import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DocumentReaderPage } from "./DocumentReaderPage";
import { SearchResultsPage } from "./SearchResultsPage";
import { TipDetailPage } from "./TipDetailPage";

afterEach(() => vi.restoreAllMocks());

function json(data: unknown) {
  return Promise.resolve(
    new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "content-type": "application/json" }
    })
  );
}

describe("knowledge detail views", () => {
  it("loads a sandboxed document frame and its TOC", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation((input) => {
      const url = String(input);
      return url.endsWith("/toc")
        ? json({ toc: [{ id: "core", title: "核心观点", level: 2, children: [] }] })
        : json({ id: "paper-001", title: "Attention Research", contentUrl: "/content/papers/paper-001/", status: "available" });
    });

    render(
      <MemoryRouter initialEntries={["/papers/paper-001"]}>
        <Routes><Route path="/:module/:id" element={<DocumentReaderPage />} /></Routes>
      </MemoryRouter>
    );

    expect(await screen.findByRole("heading", { name: "Attention Research" })).toBeVisible();
    expect(screen.getByRole("button", { name: "核心观点" })).toBeVisible();
    expect(screen.getByTitle("Attention Research")).toHaveAttribute("sandbox", "allow-same-origin");
  });

  it("renders Markdown tips without executing raw HTML", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(() =>
      json({
        id: "tip-001",
        title: "定位慢接口",
        summary: "拆分耗时",
        contentFormat: "markdown",
        content: "## 操作步骤\n\n记录耗时。\n\n<script>alert('x')</script>",
        tags: ["性能"],
        scenario: "接口变慢",
        difficulty: "beginner",
        updatedAt: "2026-01-01T00:00:00.000Z"
      })
    );

    render(
      <MemoryRouter initialEntries={["/tips/tip-001"]}>
        <Routes><Route path="/tips/:id" element={<TipDetailPage />} /></Routes>
      </MemoryRouter>
    );

    expect(await screen.findByRole("heading", { name: "定位慢接口" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "操作步骤" })).toBeVisible();
    expect(document.querySelector("script")).toBeNull();
  });

  it("shows global search results grouped by module", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(() =>
      json({ groups: [{ module: "papers", total: 1, items: [{ id: "paper-001", title: "Attention Research", keywords: ["Attention"], status: "available", updatedAt: "2026-01-01T00:00:00.000Z" }] }] })
    );

    render(
      <MemoryRouter initialEntries={["/search?q=attention"]}>
        <Routes><Route path="/search" element={<SearchResultsPage />} /></Routes>
      </MemoryRouter>
    );

    expect(await screen.findByRole("heading", { name: "论文整理" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Attention Research/ })).toHaveAttribute("href", "/papers/paper-001");
  });
});
