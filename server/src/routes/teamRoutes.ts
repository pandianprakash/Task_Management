// routes/teamRoutes.ts
import express from "express";
import { getTasksCountByMember } from "@controllers/teamController";
import verifyJWT from "@middlewares/verifyJWT";

const router = express.Router();

router.get("/:workspace_id/task-counts", verifyJWT, getTasksCountByMember);

export default router;
