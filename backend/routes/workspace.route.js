import express from 'express';
import { getWorkspaces, addWorkSpace, getBoardsByWorkspaceId, addBoardsByWorkSpaceId } from "../controllers/workspace.controller.js";
import authMiddleware from '../middleware/auth.Middleware.js';
const router = express.Router();

router.get("/getWorkspaces", authMiddleware, getWorkspaces)
router.post("/addWorkspaces", authMiddleware, addWorkSpace)
router.get("/:workspaceId/boards", authMiddleware, getBoardsByWorkspaceId)
router.post("/:workspaceId/boards", authMiddleware, addBoardsByWorkSpaceId)

export default router;