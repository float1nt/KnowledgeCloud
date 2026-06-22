import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { DocumentModule, KnowledgeDocument } from "../../services/apiClient";

export function DocumentCard({ document, module }: { document: KnowledgeDocument; module: DocumentModule }) {
  return (
    <Link
      className={`document-card${document.status === "unavailable" ? " unavailable" : ""}`}
      to={`/${module}/${document.id}`}
      aria-disabled={document.status === "unavailable"}
    >
      <div className="document-card-heading">
        <h2>{document.title}</h2>
        <ArrowUpRight aria-hidden="true" size={17} />
      </div>
      <div className="tag-list">
        {document.keywords.slice(0, 3).map((keyword) => (
          <span className="tag" key={keyword}>{keyword}</span>
        ))}
        {document.keywords.length > 3 ? <span className="tag tag-count">+{document.keywords.length - 3}</span> : null}
      </div>
    </Link>
  );
}
