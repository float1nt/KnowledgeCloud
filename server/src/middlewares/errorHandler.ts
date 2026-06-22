import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/AppError.js";
import type { LogService } from "../services/LogService.js";

export function notFound(): RequestHandler {
  return (_request, response) => {
    response.status(404).json({
      success: false,
      error: { code: "ROUTE_NOT_FOUND", message: "Route not found" },
      meta: { requestId: response.locals.requestId }
    });
  };
}

export function errorHandler(log: LogService): ErrorRequestHandler {
  return (error: unknown, _request, response, _next) => {
    const appError = error instanceof AppError
      ? error
      : error instanceof ZodError
        ? new AppError("INVALID_REQUEST", "Invalid request", 400)
        : new AppError("INTERNAL_SERVER_ERROR", "Internal server error", 500);

    log.error("api.request.failed", {
      requestId: response.locals.requestId,
      code: appError.code
    });
    response.status(appError.status).json({
      success: false,
      error: { code: appError.code, message: appError.message },
      meta: { requestId: response.locals.requestId }
    });
  };
}
