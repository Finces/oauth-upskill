import express from 'express';
import { AuthRegisterRoute } from './routes/auth/register.route';
import { AuthLoginRoute } from './routes/auth/login.route';
import { ApiTimeRoute } from './routes/api/time.route';
import { HomeRoute } from './routes/home.route';
import { LogRequestMiddleware } from './middleware/log-request.middleware';
import bodyParser from 'body-parser';
import { AuthorizeMiddleware } from './middleware/authorize.middleware';

(async (): Promise<void> => {
  const app = express();

  app.use(LogRequestMiddleware);
  app.use(bodyParser.json());

  app.get('/', HomeRoute);

  app.post('/auth/register', AuthRegisterRoute);
  app.post('/auth/login', AuthLoginRoute);

  app.get('/api/time', AuthorizeMiddleware, ApiTimeRoute);

  app.listen(process.env.APP_PORT);

  console.log(`App runs on port: ${process.env.APP_PORT}`);
})();