import { basename, join } from "node:path";
import type { Request, Response } from "express";
import { z } from "zod";
import { AppError } from "../errors/AppError.js";
import { documentModuleSchema } from "../models/ModuleType.js";
import type { DocumentService } from "../services/DocumentService.js";
import type { FileStorageService } from "../services/FileStorageService.js";
import type { HtmlTocService } from "../services/HtmlTocService.js";

const idSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const fileSchema = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/);

function setContentHeaders(response: Response) {
  response.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'none'; object-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'"
  );
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Cache-Control", "no-cache");
}

export class ContentController {
  constructor(
    private readonly documents: DocumentService,
    private readonly files: FileStorageService,
    private readonly toc: HtmlTocService
  ) {}

  document = async (request: Request, response: Response) => {
    const module = documentModuleSchema.parse(request.params.module);
    const id = idSchema.parse(request.params.id);
    const document = await this.documents.getById(module, id);
    const html = await this.files.readText(
      this.files.resolveMetadataPath(document.htmlPath)
    );
    if (/<\s*(script|form|iframe)\b/i.test(html)) {
      throw new AppError("UNSAFE_HTML_CONTENT", "Unsafe HTML content", 422);
    }
    setContentHeaders(response);
    response.type("html").send(this.toc.process(html).html);
  };

  asset = async (request: Request, response: Response) => {
    const module = documentModuleSchema.parse(request.params.module);
    const id = idSchema.parse(request.params.id);
    const file = fileSchema.parse(request.params.file);
    const document = await this.documents.getById(module, id);
    const assetRoot = this.files.resolveMetadataPath(document.assetDir);
    const assetPath = this.files.safeResolve(
      join(module, "documents", id, "assets", basename(file))
    );
    if (!assetPath.startsWith(assetRoot)) {
      throw new AppError("INVALID_STORAGE_PATH", "Invalid asset path", 400);
    }
    setContentHeaders(response);
    response.type(file).send(await this.files.readBuffer(assetPath));
  };
}
