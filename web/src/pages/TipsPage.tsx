import { useEffect, useMemo, useState } from "react";
import { KnowledgeCard } from "../components/card/KnowledgeCard";
import { SearchBar } from "../components/search/SearchBar";
import { EmptyState, ErrorState, LoadingState } from "../components/ui/PageState";
import { apiClient, type KnowledgeCard as KnowledgeCardType } from "../services/apiClient";

export function TipsPage() {
  const [query, setQuery] = useState("");
  const [cards, setCards] = useState<KnowledgeCardType[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    apiClient.cards(controller.signal).then((data) => { setCards(data); setState("ready"); }).catch((error: unknown) => { if ((error as Error).name !== "AbortError") setState("error"); });
    return () => controller.abort();
  }, [attempt]);

  const filtered = useMemo(() => {
    const value = query.normalize("NFKC").toLocaleLowerCase().trim();
    if (!value) return cards;
    return cards.filter((card) => [card.title, card.summary, ...card.tags].some((field) => field.normalize("NFKC").toLocaleLowerCase().includes(value)));
  }, [cards, query]);

  return (
    <section className="module-page page-enter">
      <header className="module-header"><h1>技巧归纳</h1><SearchBar value={query} onChange={setQuery} scope="module" placeholder="搜索技巧标题或标签" /></header>
      {state === "loading" ? <LoadingState /> : null}
      {state === "error" ? <ErrorState onRetry={() => setAttempt((value) => value + 1)} /> : null}
      {state === "ready" && filtered.length === 0 ? <EmptyState message={query ? "没有匹配的技巧" : undefined} /> : null}
      {state === "ready" && filtered.length > 0 ? <div className="tip-grid">{filtered.map((card) => <KnowledgeCard card={card} key={card.id} />)}</div> : null}
    </section>
  );
}
