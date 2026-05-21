import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import extractRouter from './routes/extract.js';

const app = express();

// Security and Performance Middleware
app.use(helmet({
  contentSecurityPolicy: false
}));
app.use(compression());
app.use(cors());
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Limit each IP to 10 extractions per windowMs
  message: { error: 'Rate limit exceeded. Please try again in an hour.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// API Routes
app.use('/api/extract', limiter, extractRouter);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'DesignLift Backend',
    uptime: process.uptime()
  });
});

export default app;
