import { useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { DocumentCardGrid } from "../components/document/DocumentCardGrid";
import { SearchBar } from "../components/search/SearchBar";
import { EmptyState, ErrorState, LoadingState } from "../components/ui/PageState";
import { apiClient, type DocumentModule, type KnowledgeDocument } from "../services/apiClient";

const moduleNames: Record<DocumentModule, string> = {
  papers: "论文整理",
  "work-summaries": "工作总结",
  courses: "课程归纳"
};

export function DocumentModulePage() {
  const params = useParams();
  const location = useLocation();
  const module = (params.module ?? location.pathname.split("/").filter(Boolean)[0]) as DocumentModule;
  const [query, setQuery] = useState("");
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState("loading");
    apiClient.documents(module, controller.signal)
      .then((data) => { setDocuments(data); setState("ready"); })
      .catch((error: unknown) => { if ((error as Error).name !== "AbortError") setState("error"); });
    return () => controller.abort();
  }, [module, attempt]);

  const filtered = useMemo(() => {
    const normalized = query.normalize("NFKC").toLocaleLowerCase().trim();
    if (!normalized) return documents;
    return documents.filter((document) =>
      [document.title, ...document.keywords].some((value) => value.normalize("NFKC").toLocaleLowerCase().includes(normalized))
    );
  }, [documents, query]);

  return (
    <section className="module-page page-enter">
      <header className="module-header">
        <h1>{moduleNames[module]}</h1>
        <SearchBar value={query} onChange={setQuery} scope="module" placeholder={`搜索${moduleNames[module]}标题或关键词`} />
      </header>
      {state === "loading" ? <LoadingState /> : null}
      {state === "error" ? <ErrorState onRetry={() => setAttempt((value) => value + 1)} /> : null}
      {state === "ready" && filtered.length === 0 ? <EmptyState message={query ? "没有匹配的内容" : undefined} /> : null}
      {state === "ready" && filtered.length > 0 ? <DocumentCardGrid documents={filtered} module={module} /> : null}
    </section>
  );
}
