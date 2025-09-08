import { Database } from 'sqlite3';

export const db = new Database(
  'local-db.db',
  (error: Error | null): void => {
    if (error) {
      console.log(error);
    }
  },
);
