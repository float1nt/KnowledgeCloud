import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import { ErrorState, LoadingState } from "../components/ui/PageState";
import { apiClient, type KnowledgeCard } from "../services/apiClient";

export function TipDetailPage() {
  const { id } = useParams();
  const [card, setCard] = useState<KnowledgeCard>();
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    apiClient.card(id, controller.signal).then((data) => { setCard(data); setState("ready"); }).catch((error: unknown) => { if ((error as Error).name !== "AbortError") setState("error"); });
    return () => controller.abort();
  }, [id]);

  return (
    <main className="tip-detail-page page-enter">
      <header className="detail-topbar"><Link className="icon-link" to="/tips" aria-label="返回技巧归纳"><ArrowLeft aria-hidden="true" size={19} /></Link></header>
      {state === "loading" ? <LoadingState /> : null}
      {state === "error" ? <ErrorState /> : null}
      {state === "ready" && card ? (
        <article className="tip-article">
          <div className="tip-kicker">技巧归纳 · {card.difficulty}</div>
          <h1>{card.title}</h1>
          <p className="tip-summary">{card.summary}</p>
          <div className="tag-list">{card.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          <div className="markdown-content"><ReactMarkdown skipHtml>{card.content}</ReactMarkdown></div>
        </article>
      ) : null}
    </main>
  );
}
