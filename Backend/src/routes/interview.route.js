import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import upload from "../middleware/file.middleware.js";
import generateReport from "../controllers/interview.controller.js";

const interviewRouter = express.Router();

interviewRouter.post(
    "/generate",
    authMiddleware.getme,
    upload.single("resume"),
    generateReport
);

export default interviewRouter;