import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { KnowledgeCard as KnowledgeCardType } from "../../services/apiClient";

export function KnowledgeCard({ card }: { card: KnowledgeCardType }) {
  return (
    <Link className="tip-card" to={`/tips/${card.id}`}>
      <div className="document-card-heading"><h2>{card.title}</h2><ArrowUpRight aria-hidden="true" size={17} /></div>
      <p>{card.summary}</p>
      <div className="tag-list">{card.tags.slice(0, 3).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
    </Link>
  );
}
