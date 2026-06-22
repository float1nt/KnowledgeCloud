import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DocumentModulePage } from "./DocumentModulePage";

afterEach(() => vi.restoreAllMocks());

describe("DocumentModulePage", () => {
  it("shows compact document cards and filters the current module", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          data: [
            {
              id: "paper-001",
              title: "Attention Research",
              summary: "This summary must not be shown on the card",
              keywords: ["Transformer", "Attention", "NLP", "Paper"],
              status: "available",
              updatedAt: "2026-01-01T00:00:00.000Z"
            }
          ],
          meta: { total: 1 }
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    render(
      <MemoryRouter initialEntries={["/papers"]}>
        <Routes>
          <Route path="/papers" element={<DocumentModulePage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByRole("heading", { name: "论文整理" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Attention Research/ })).toBeVisible();
    expect(screen.queryByText("This summary must not be shown on the card")).not.toBeInTheDocument();
    expect(screen.getByText("Transformer")).toBeVisible();
    expect(screen.queryByText("Paper")).not.toBeInTheDocument();

    await userEvent.type(screen.getByRole("searchbox", { name: "当前模块搜索" }), "missing");
    await waitFor(() => expect(screen.queryByText("Attention Research")).not.toBeInTheDocument());
  });
});
