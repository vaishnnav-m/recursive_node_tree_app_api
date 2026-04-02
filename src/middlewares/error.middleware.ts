import { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError";

export function handleError(
   err: unknown,
   req: Request,
   res: Response,
   _next: NextFunction
) {
   let statusCode = 500;
   let message = "An unexpected server error occurred.";

   if (err instanceof AppError) {
      statusCode = err.statusCode;
      message = err.message;
   } else if (err instanceof Error) {
      console.error(err.message, { stack: err.stack });
   } else {
      console.error("Unknown error", { err });
   }

   console.error(`[${statusCode}] ${message}`, err);
   res.status(statusCode).json({
      success: false,
      message,
   });
}