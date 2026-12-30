import express from "express";
import ChatController from '../controllers/chatController.js'
import { authOrGenerateMiddleware } from '../middleware/authMiddleware.js'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const router = express.Router();

router.post("/", authOrGenerateMiddleware,ChatController);

