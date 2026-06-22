import { resolve } from "node:path";
import express, { type Express } from "express";
import { CardController } from "./controllers/CardController.js";
import { ContentController } from "./controllers/ContentController.js";
import { DocumentController } from "./controllers/DocumentController.js";
import { SearchController } from "./controllers/SearchController.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import { requestContext } from "./middlewares/requestContext.js";
import { JsonCardRepository } from "./models/repositories/JsonCardRepository.js";
import { JsonDocumentRepository } from "./models/repositories/JsonDocumentRepository.js";
import { cardRoutes } from "./routes/card.routes.js";
import { contentRoutes } from "./routes/content.routes.js";
import { documentRoutes } from "./routes/document.routes.js";
import { searchRoutes } from "./routes/search.routes.js";
import { CardService } from "./services/CardService.js";
import { DocumentService } from "./services/DocumentService.js";
import { FileStorageService } from "./services/FileStorageService.js";
import { HtmlTocService } from "./services/HtmlTocService.js";
import { LogService } from "./services/LogService.js";
import { SearchService } from "./services/SearchService.js";

type AppOptions = { storageRoot?: string; log?: LogService };

export function createApp(options: AppOptions = {}): Express {
  const app = express();
  const storageRoot = options.storageRoot ?? resolve(process.cwd(), "../storage");
  const log = options.log ?? new LogService();
  const documentRepository = new JsonDocumentRepository(storageRoot);
  const cardRepository = new JsonCardRepository(storageRoot);
  const documentService = new DocumentService(documentRepository);
  const cardService = new CardService(cardRepository);
  const searchService = new SearchService(documentRepository, cardRepository);
  const fileService = new FileStorageService(storageRoot);
  const tocService = new HtmlTocService();

  app.disable("x-powered-by");
  app.use(express.json({ limit: "1mb" }));
  app.use(requestContext(log));

  app.get("/api/v1/health", (_request, response) => {
    response.json({
      success: true,
      data: { status: "ok", version: "0.1.0" },
      meta: { requestId: response.locals.requestId }
    });
  });

  app.use(
    "/api/v1/documents",
    documentRoutes(new DocumentController(documentService, fileService, tocService))
  );
  app.use("/api/v1/cards", cardRoutes(new CardController(cardService)));
  app.use("/api/v1/search", searchRoutes(new SearchController(searchService)));
  app.use(
    "/content",
    contentRoutes(new ContentController(documentService, fileService, tocService))
  );
  app.use(notFound());
  app.use(errorHandler(log));

  return app;
}
