import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import db from './backend/config/db.js'; // Import SQLite DB
import authRoutes from './backend/routes/authRoutes.js';
import lessonRoutes from './backend/routes/lessonRoutes.js';
import challengeRoutes from './backend/routes/challengeRoutes.js';
import leaderboardRoutes from './backend/routes/leaderboardRoutes.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Middleware
  app.use(cors());
  app.use(express.json());

  console.log('SQLite Database initialized');

  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/lessons', lessonRoutes);
  app.use('/api/challenges', challengeRoutes);
  app.use('/api/leaderboard', leaderboardRoutes);

  app.post('/api/seed', async (req, res) => {
    try {
      db.prepare('DELETE FROM lessons').run();
      db.prepare('DELETE FROM challenges').run();
      
      const insertLesson = db.prepare(`
        INSERT INTO lessons (title, content, category, rewardPoints, quizData, rewardXP)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      insertLesson.run(
        'Ecosystems & Biodiversity',
        'Ecosystems are complex networks of living organisms and their physical environment...',
        'Ecosystems',
        20,
        JSON.stringify({
          questions: [
            { question: 'What is an ecosystem?', options: ['A single animal', 'A community of living and non-living things', 'Just plants'], correctAnswer: 1 }
          ],
          rewardXP: 50
        }),
        50
      );

      insertLesson.run(
        'Climate Change Basics',
        'Climate change refers to long-term shifts in temperatures and weather patterns...',
        'Climate Change',
        20,
        JSON.stringify({
          questions: [
            { question: 'What is the main cause of current global warming?', options: ['Volcanoes', 'Human activities', 'The Moon'], correctAnswer: 1 }
          ],
          rewardXP: 50
        }),
        50
      );

      const insertChallenge = db.prepare(`
        INSERT INTO challenges (title, description, rewardXP, category)
        VALUES (?, ?, ?, ?)
      `);

      insertChallenge.run('Plant a Tree', 'Plant a sapling in your neighborhood and upload a photo.', 100, 'Nature');
      insertChallenge.run('Plastic-Free Day', 'Go a whole day without using single-use plastics.', 50, 'Waste');

      res.json({ message: 'Database seeded successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'EcoRise API is running with SQLite' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
