import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { userRoutes } from './routes/userRoutes';
import { errorMiddleware } from './middlewares/errorMiddleware';
import logger from './utils/logger';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());  // Middleware to parse JSON request bodies

// API routes
app.use('/api/users', userRoutes);

// Global error handler
app.use(errorMiddleware);

// Starting the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  logger.info(`Server running on port ${PORT}`);
});
