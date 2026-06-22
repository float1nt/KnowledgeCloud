import type { Request, Response } from "express";
import { z } from "zod";
import type { CardService } from "../services/CardService.js";

const idSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export class CardController {
  constructor(private readonly cards: CardService) {}

  list = async (_request: Request, response: Response) => {
    const data = await this.cards.list();
    response.json({
      success: true,
      data,
      meta: { total: data.length, requestId: response.locals.requestId }
    });
  };

  detail = async (request: Request, response: Response) => {
    response.json({
      success: true,
      data: await this.cards.getById(idSchema.parse(request.params.id)),
      meta: { requestId: response.locals.requestId }
    });
  };
}
