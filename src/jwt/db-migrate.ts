import { db } from './database/db-init';

db.run(`
  CREATE TABLE IF NOT EXISTS users (
    email varchar(255),
    password varchar(255)
  )
`);