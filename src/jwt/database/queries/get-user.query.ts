import { db } from '../db-init';

export async function getUserQuery(email: string, hashedPassword: string): Promise<any> {
  return new Promise((resolve, reject) => {
    db.get(`SELECT * FROM users WHERE email = $email`,
      {
        $email: email,
      },
      (error: Error, row: any) => {
        if (error) reject(error);

        resolve(row);
      });
  });
}