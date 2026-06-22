import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import type { LogService } from "../services/LogService.js";

export function requestContext(log: LogService) {
  return (request: Request, response: Response, next: NextFunction) => {
    const startedAt = performance.now();
    const requestId = request.header("x-request-id") ?? randomUUID();
    response.locals.requestId = requestId;
    response.setHeader("x-request-id", requestId);
    response.on("finish", () => {
      log.info("api.request.completed", {
        requestId,
        method: request.method,
        route: request.path,
        status: response.statusCode,
        durationMs: Math.round(performance.now() - startedAt)
      });
    });
    next();
  };
}
