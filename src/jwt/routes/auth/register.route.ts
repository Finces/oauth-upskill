import { Request, Response } from 'express';
import { hashSync } from 'bcrypt';
import { createUserQuery } from '../../database/queries/create-user.query';

export async function AuthRegisterRoute(request: Request, response: Response): Promise<void> {
  const userData = request.body;
  const hashedPassword = hashSync(userData.password, 10);

  await createUserQuery(userData.email, hashedPassword);

  response.sendStatus(201);
}