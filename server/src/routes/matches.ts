import { Router, Request, Response } from 'express';
import { Match } from '../models/Match';
import { authMiddleware, requireRole } from '../middleware/auth';

const router = Router();

// Get all matches
router.get('/', async (req: Request, res: Response) => {
  try {
    const matches = await Match.find().sort({ scheduledDate: -1 });
    return res.json(matches);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Get match by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }
    return res.json(match);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Create match (admin only)
router.post('/', authMiddleware, requireRole(['admin']), async (req: Request, res: Response) => {
  try {
    const match = new Match(req.body);
    await match.save();
    return res.status(201).json(match);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Update match (admin only)
router.put('/:id', authMiddleware, requireRole(['admin']), async (req: Request, res: Response) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }
    return res.json(match);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
