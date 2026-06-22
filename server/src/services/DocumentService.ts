import { AppError } from "../errors/AppError.js";
import type { DocumentModule } from "../models/ModuleType.js";
import type { DocumentRepository } from "../models/repositories/DocumentRepository.js";

export class DocumentService {
  constructor(private readonly repository: DocumentRepository) {}

  listByModule(module: DocumentModule) {
    return this.repository.findByModule(module);
  }

  async getById(module: DocumentModule, id: string) {
    const document = await this.repository.findById(module, id);
    if (!document) {
      throw new AppError("DOCUMENT_NOT_FOUND", "Document not found", 404);
    }

    return {
      ...document,
      contentUrl: `/content/${module}/${document.id}/`
    };
  }
}
