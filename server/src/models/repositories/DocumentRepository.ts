import type { KnowledgeDocument } from "../KnowledgeDocument.js";
import type { DocumentModule } from "../ModuleType.js";

export interface DocumentRepository {
  findByModule(module: DocumentModule): Promise<KnowledgeDocument[]>;
  findById(
    module: DocumentModule,
    id: string
  ): Promise<KnowledgeDocument | undefined>;
}
