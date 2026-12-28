import { app } from './app.ts';

const port = Number(process.env.PORT ?? 3000);
app.listen(port, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`Backend en http://127.0.0.1:${port}`);
});
