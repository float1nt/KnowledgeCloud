import { Router } from "express";
import type { CardController } from "../controllers/CardController.js";

export function cardRoutes(controller: CardController) {
  const router = Router();
  router.get("/", controller.list);
  router.get("/:id", controller.detail);
  return router;
}
