import { Request, Response } from 'express';

export async function ApiTimeRoute(request: Request, response: Response): Promise<void> {
  response.send({
    currentDate: new Date(),
  });
}