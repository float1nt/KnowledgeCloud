import { Router } from "express";
import type { ContentController } from "../controllers/ContentController.js";

export function contentRoutes(controller: ContentController) {
  const router = Router();
  router.get("/:module/:id/assets/:file", controller.asset);
  router.get("/:module/:id/", controller.document);
  return router;
}
