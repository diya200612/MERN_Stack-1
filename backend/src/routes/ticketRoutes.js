import express from 'express';
const router = express.Router();
import {
  getTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from '../controllers/ticketController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').get(protect, getTickets).post(protect, createTicket);
router.route('/:id').put(protect, updateTicket).delete(protect, deleteTicket);

export default router;