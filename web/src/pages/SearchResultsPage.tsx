import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchBar } from "../components/search/SearchBar";
import { EmptyState, ErrorState, LoadingState } from "../components/ui/PageState";
import { apiClient, type SearchGroup } from "../services/apiClient";

const moduleNames: Record<string, string> = { papers: "论文整理", "work-summaries": "工作总结", tips: "技巧归纳", courses: "课程归纳" };

export function SearchResultsPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const [input, setInput] = useState(query);
  const [groups, setGroups] = useState<SearchGroup[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    setState("loading");
    apiClient.search(query, "all", controller.signal).then((data) => { setGroups(data.groups); setState("ready"); }).catch((error: unknown) => { if ((error as Error).name !== "AbortError") setState("error"); });
    return () => controller.abort();
  }, [query]);

  return (
    <section className="module-page search-page page-enter">
      <header className="module-header"><h1>全局搜索</h1><SearchBar value={input} onChange={setInput} scope="global" onSubmit={(value) => setParams({ q: value })} /></header>
      {state === "loading" ? <LoadingState /> : null}
      {state === "error" ? <ErrorState /> : null}
      {state === "ready" && groups.length === 0 ? <EmptyState message="没有匹配的知识" /> : null}
      {state === "ready" ? groups.map((group) => (
        <section className="search-group" key={group.module}>
          <div className="search-group-heading"><h2>{moduleNames[group.module]}</h2><span>{group.total}</span></div>
          <div className="document-grid">{group.items.map((item) => (
            <a className="document-card search-card" href={group.module === "tips" ? `/tips/${item.id}` : `/${group.module}/${item.id}`} key={item.id}>
              <div className="document-card-heading"><h3>{item.title}</h3></div>
              <div className="tag-list">{item.keywords.slice(0, 3).map((keyword) => <span className="tag" key={keyword}>{keyword}</span>)}</div>
            </a>
          ))}</div>
        </section>
      )) : null}
    </section>
  );
}
