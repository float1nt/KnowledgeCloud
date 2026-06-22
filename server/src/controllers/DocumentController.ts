import type { Request, Response } from "express";
import { z } from "zod";
import { AppError } from "../errors/AppError.js";
import { documentModuleSchema } from "../models/ModuleType.js";
import type { DocumentService } from "../services/DocumentService.js";
import type { FileStorageService } from "../services/FileStorageService.js";
import type { HtmlTocService } from "../services/HtmlTocService.js";

const idSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export class DocumentController {
  constructor(
    private readonly documents: DocumentService,
    private readonly files: FileStorageService,
    private readonly toc: HtmlTocService
  ) {}

  list = async (request: Request, response: Response) => {
    const module = documentModuleSchema.parse(request.params.module);
    const data = await this.documents.listByModule(module);
    response.json({
      success: true,
      data,
      meta: {
        total: data.length,
        sort: "updatedAt",
        order: "desc",
        requestId: response.locals.requestId
      }
    });
  };

  detail = async (request: Request, response: Response) => {
    const module = documentModuleSchema.parse(request.params.module);
    const id = idSchema.parse(request.params.id);
    response.json({
      success: true,
      data: await this.documents.getById(module, id),
      meta: { requestId: response.locals.requestId }
    });
  };

  tableOfContents = async (request: Request, response: Response) => {
    const module = documentModuleSchema.parse(request.params.module);
    const id = idSchema.parse(request.params.id);
    const document = await this.documents.getById(module, id);
    if (document.status !== "available") {
      throw new AppError("HTML_FILE_NOT_FOUND", "Document content unavailable", 404);
    }
    const html = await this.files.readText(
      this.files.resolveMetadataPath(document.htmlPath)
    );
    response.json({
      success: true,
      data: { toc: this.toc.process(html).toc },
      meta: { requestId: response.locals.requestId }
    });
  };
}
