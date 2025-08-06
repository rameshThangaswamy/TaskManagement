import express from 'express';
import { getTasksByListId, addList } from "../controllers/list.controller.js";
import authMiddleware from '../middleware/auth.Middleware.js';
const router = express.Router();

router.get("/:listId/tasks", authMiddleware, getTasksByListId)
router.post("/addList", authMiddleware, addList)

export default router;