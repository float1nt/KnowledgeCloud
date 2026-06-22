import type { DocumentModule, KnowledgeDocument } from "../../services/apiClient";
import { DocumentCard } from "./DocumentCard";

export function DocumentCardGrid({ documents, module }: { documents: KnowledgeDocument[]; module: DocumentModule }) {
  return (
    <div className="document-grid">
      {documents.map((document) => (
        <DocumentCard document={document} module={module} key={document.id} />
      ))}
    </div>
  );
}
