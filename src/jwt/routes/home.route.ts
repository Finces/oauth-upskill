import { Request, Response } from 'express';

export function HomeRoute(request: Request, response: Response): void {
  response.send('OK');
}