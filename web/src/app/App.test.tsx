import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("shows the minimal knowledge home", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "KnowledgeCloud" })).toBeVisible();
    expect(screen.getByRole("searchbox", { name: "全局搜索" })).toBeVisible();
    expect(screen.getByRole("link", { name: /论文整理/ })).toHaveAttribute("href", "/papers");
    expect(screen.getByRole("link", { name: /工作总结/ })).toHaveAttribute("href", "/work-summaries");
    expect(screen.getByRole("link", { name: /技巧归纳/ })).toHaveAttribute("href", "/tips");
    expect(screen.getByRole("link", { name: /课程归纳/ })).toHaveAttribute("href", "/courses");
  });
});
