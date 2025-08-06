import express from 'express';
import { addTasks, updateTaskById, deleteTaskById, moveTaskById } from "../controllers/task.controller.js";
import authMiddleware from '../middleware/auth.Middleware.js';
const router = express.Router();

router.post("/addTasks", authMiddleware, addTasks)
router.put("/:taskId", authMiddleware, updateTaskById)
router.delete("/:taskId", authMiddleware, deleteTaskById)
router.put("/:taskId/move", authMiddleware, moveTaskById)

export default router;