import type { Request, Response } from "express";
import { z } from "zod";
import { moduleTypeSchema } from "../models/ModuleType.js";
import type { SearchService } from "../services/SearchService.js";

const searchSchema = z.object({
  q: z.string().trim().max(100).default(""),
  scope: z.union([moduleTypeSchema, z.literal("all")]).default("all")
});

export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  search = async (request: Request, response: Response) => {
    const query = searchSchema.parse(request.query);
    response.json({
      success: true,
      data: { groups: await this.searchService.search(query.q, query.scope) },
      meta: {
        query: query.q,
        scope: query.scope,
        requestId: response.locals.requestId
      }
    });
  };
}
