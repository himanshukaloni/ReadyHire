import { PDFParse } from "pdf-parse";
import generateInterviewReport from "../services/ai.service.js";
import interviewReportModel from "../models/interviewReport.model.js";

async function generateReport(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Resume PDF file is required" });
        }

        const parser = new PDFParse({ data: req.file.buffer });
        const resumeData = await parser.getText();
        await parser.destroy();
        const resumeContent = resumeData.text;

        const { selfDescribe, jobDescribe } = req.body;

        const interviewReportByAI = await generateInterviewReport({
            resume: resumeContent,
            jobDescribe,
            selfDescribe,
        });

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent,
            selfDescribe,
            jobDescribe,
            ...interviewReportByAI,
        });

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport,
        });
    } catch (error) {
        console.error("Report generation failed:", error);
        return res.status(500).json({
            message: "Failed to generate interview report",
            error: error.message,
        });
    }
}

export default generateReport;