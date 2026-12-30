import pdfParse from "pdf-parse";
import interviewReportmodel from "../models/interviewReport.model.js";
import generateInterviewReport from "../services/ai.service.js"; // apna actual AI service path check kar lena

async function generateReport(req, res) {
  try {
    const userId = req.user?.id || req.user?._id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized user. Please log in again." });
    }

    // 24-hour rate limit check (with _id timestamp fallback for older docs)
    const LIMIT_MS = 24 * 60 * 60 * 1000;
    const lastReport = await interviewReportmodel
      .findOne({ user: userId })
      .sort({ _id: -1 })
      .select("createdAt");

    console.log("User ID:", userId, "Last Report:", lastReport);

    if (lastReport) {
      const reportTime = lastReport.createdAt
        ? new Date(lastReport.createdAt).getTime()
        : lastReport._id.getTimestamp().getTime();

      const elapsed = Date.now() - reportTime;

      if (elapsed < LIMIT_MS) {
        const remainingMs = LIMIT_MS - elapsed;
        const hoursLeft = Math.floor(remainingMs / (1000 * 60 * 60));
        const minutesLeft = Math.ceil((remainingMs % (1000 * 60 * 60)) / (1000 * 60));

        return res.status(429).json({
          message: `Daily limit reached. You can generate a new report in ${hoursLeft}h ${minutesLeft}m.`,
          nextAllowedAt: new Date(reportTime + LIMIT_MS).toISOString(),
        });
      }
    }

    // Read body & file
    const jobDescribe = (req.body.jobDescribe || req.body.jobDescription || "").trim();
    const selfDescribe = (req.body.selfDescribe || req.body.selfDescription || "").trim();

    if (!jobDescribe || !selfDescribe) {
      return res.status(400).json({ message: "Job description and self description are required." });
    }

    if (!req.file || !req.file.buffer || req.file.buffer.length === 0) {
      return res.status(400).json({ message: "Resume PDF is required." });
    }

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({ message: "Only PDF files are supported." });
    }

    // Parse PDF safely
    let resumeText = "";
    try {
      const data = await pdfParse(req.file.buffer);
      resumeText = (data.text || "").trim();
    } catch (pdfError) {
      console.error("PDF parse error:", pdfError.message);
      return res.status(400).json({
        message:
          "Could not read this PDF. Please re-save it using Chrome Print → Save as PDF and try again.",
        error: pdfError.message,
      });
    }

    if (!resumeText) {
      return res.status(400).json({
        message: "No readable text found in the PDF. Please upload a text-based PDF resume.",
      });
    }

    const aiReport = await generateInterviewReport({
      resume: resumeText,
      selfDescribe,
      jobDescribe,
    });

    const interviewReport = await interviewReportmodel.create({
      user: userId,
      resume: resumeText,
      jobDescribe,
      selfDescribe,
      ...aiReport,
    });

    return res.status(201).json({
      message: "Interview report generated successfully",
      interviewReport,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to generate interview report",
      error: error.message || String(error),
    });
  }
}

export default generateReport;