import express from 'express';
import { health } from './routes/health.ts';

export const app = express();
app.use('/health', health);
