import { Router } from "express";
import type { DocumentController } from "../controllers/DocumentController.js";

export function documentRoutes(controller: DocumentController) {
  const router = Router();
  router.get("/:module", controller.list);
  router.get("/:module/:id", controller.detail);
  router.get("/:module/:id/toc", controller.tableOfContents);
  return router;
}
