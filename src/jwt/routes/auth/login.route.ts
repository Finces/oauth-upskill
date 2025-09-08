import { Request, Response } from 'express';
import { hashSync, compareSync } from 'bcrypt';
import { sign } from 'jsonwebtoken';
import { getUserQuery } from '../../database/queries/get-user.query';

export async function AuthLoginRoute(request: Request, response: Response): Promise<void> {
  const userData = request.body;
  const hashedPassword = hashSync(userData.password, 10);

  const user = await getUserQuery(userData.email, hashedPassword);

  if (!user || !compareSync(userData.password, user.password)) {
    response.sendStatus(404);

    return;
  }

  const nowTimestamp = Date.now() / 1000;
  const tokenPayload = {
    iss: '2137',
    sub: user.email,
    iat: nowTimestamp,
    exp: nowTimestamp + 86400,
  };

  const accessToken = sign(tokenPayload, process.env.JWT_SECRET as string);

  response.send({
    accessToken,
  });
}