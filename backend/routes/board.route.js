import express from 'express';
import { getListByBoardId } from "../controllers/board.controller.js";
import authMiddleware from '../middleware/auth.Middleware.js';
const router = express.Router();

router.get("/:boardId/lists", authMiddleware, getListByBoardId)

export default router;