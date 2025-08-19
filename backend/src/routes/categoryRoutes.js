import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { getCategory } from "../controllers/categoryController.js";


const router = express.Router();
router.get('/list', authenticate, getCategory);

export default router;
