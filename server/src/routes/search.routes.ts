import { Router } from "express";
import type { SearchController } from "../controllers/SearchController.js";

export function searchRoutes(controller: SearchController) {
  const router = Router();
  router.get("/", controller.search);
  return router;
}
