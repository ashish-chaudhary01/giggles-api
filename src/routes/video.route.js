import express from "express";
import { getVideoToken } from "../controllers/video.controller.js";
import { protectRoute } from "../middlewares/protectRoute.js";

const router = express.Router();

router.get("/token", protectRoute, getVideoToken);

export default router;
