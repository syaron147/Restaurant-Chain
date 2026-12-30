import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { db } from './prisma/db.ts';
import authRoutes from './routes/authRoutes.js';
import branchRoutes from './routes/branchRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
//app.use('/api/auth', authRoutes);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/branches', branchRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Restaurant Chain API is running!',
    status: 'Success'
  });
});

async function startServer() {
  try {
    await db.connect();
    console.log('PostgreSQL connected successfully through Prisma!');

    app.listen(PORT, () => {
      console.log(`Restaurant Chain server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
}

startServer();