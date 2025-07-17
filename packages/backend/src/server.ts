//import 'dotenv/config';
import express from 'express';
import authRouter from './routers/authRouter';
import dotenv from 'dotenv';
dotenv.config({ path: ['.env.local', '.env'] });

const app = express();
app.disable('x-powered-by');
app.use(express.json());

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/auth', authRouter);

app.listen(port, () => {
  console.log(`🚀 App is listening on http://localhost:${port}`);
});
