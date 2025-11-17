import { Router, Request, Response } from 'express';
import { Player } from '../models/Player';
import { User } from '../models/User';
import { authMiddleware, requireRole } from '../middleware/auth';

const router = Router();

// Get all players
router.get('/', async (req: Request, res: Response) => {
  try {
    const players = await Player.find();
    return res.json(players);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Get player by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }
    return res.json(player);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Create player (admin only)
router.post('/', authMiddleware, requireRole(['admin']), async (req: Request, res: Response) => {
  try {
    const player = new Player(req.body);
    await player.save();
    return res.status(201).json(player);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Update player (admin only)
router.put('/:id', authMiddleware, requireRole(['admin']), async (req: Request, res: Response) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }
    return res.json(player);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Delete player (admin only)
router.delete('/:id', authMiddleware, requireRole(['admin']), async (req: Request, res: Response) => {
  try {
    await Player.findByIdAndDelete(req.params.id);
    return res.json({ success: true });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
