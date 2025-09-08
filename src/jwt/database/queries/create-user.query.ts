import { db } from '../db-init';

export async function createUserQuery(email: string, password: string): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    db.run(`INSERT INTO users (email, password) VALUES ($email, $password)`, {
      $email: email,
      $password: password,
    }, (error: Error) => {
      if (error) reject(error);

      resolve();
    });
  });
}