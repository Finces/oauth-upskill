import { NextFunction, Request, Response } from 'express';
import { verify } from 'jsonwebtoken';

export function AuthorizeMiddleware(request: Request, response: Response, next: NextFunction): void {
  const jwtToken = request.headers?.authorization;

  if (!jwtToken) {
    response.sendStatus(401);

    return;
  }

  try {
    verify(jwtToken, process.env.JWT_SECRET as string);
  } catch (error) {
    response.sendStatus(401);

    return;
  }

  next();
}