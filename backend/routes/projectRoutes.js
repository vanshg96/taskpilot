import express from "express";
import { createProject, getProjects } from "../controllers/projectController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, adminMiddleware, createProject);
router.get("/", authMiddleware, getProjects);



export default router;