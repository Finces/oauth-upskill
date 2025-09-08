import { NextFunction, Request, Response } from 'express';

export function LogRequestMiddleware(request: Request, response: Response, next: NextFunction): void {
  console.log(`Received request for route: ${request.method} ${request.url}`);

  next();
}