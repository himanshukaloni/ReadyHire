import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .describe("The match score (0-100) between the candidate and the job description"),

  technicalQuestions: z
    .array(
      z.object({
        technicalQuestion: z
          .string()
          .describe("The technical question that may be asked in the interview"),
        intention: z
          .string()
          .describe("The intention behind the technical question"),
        answer: z
          .string()
          .describe("A strong sample answer to the technical question"),
      })
    )
    .describe("Technical questions likely to be asked in the interview"),

  behavioralQuestions: z
    .array(
      z.object({
        behavioralQuestion: z
          .string()
          .describe("The behavioral question that may be asked in the interview"),
        intention: z
          .string()
          .describe("The intention behind the behavioral question"),
        answer: z
          .string()
          .describe("The answer to the behavioral question"),
      })
    )
    .describe("The behavioral questions that may be asked in the interview"),

  skillGaps: z
    .array(
      z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z
          .enum(["low", "medium", "high"])
          .describe("The severity of the skill gap"),
      })
    )
    .describe("Skill gaps identified between the resume and job description"),

  preparationPlan: z
    .array(
      z.object({
        day: z.number().describe("The day number of the preparation plan"),
        focusArea: z.string().describe("The main focus area for this day"),
        tasks: z
          .array(z.string())
          .describe("Specific tasks to complete on this day"),
      })
    )
    .describe("Day-by-day preparation plan for the candidate"),
});

// Plain JSON Schema (works on both Zod v3 and Zod v4)
const interviewReportJsonSchema = {
  type: "object",
  properties: {
    matchScore: {
      type: "number",
      description:
        "The match score (0-100) between the candidate and the job description",
    },
    technicalQuestions: {
      type: "array",
      description: "Technical questions likely to be asked in the interview",
      items: {
        type: "object",
        properties: {
          technicalQuestion: {
            type: "string",
            description: "The technical question that may be asked in the interview",
          },
          intention: {
            type: "string",
            description: "The intention behind the technical question",
          },
          answer: {
            type: "string",
            description: "A strong sample answer to the technical question",
          },
        },
        required: ["technicalQuestion", "intention", "answer"],
      },
    },
    behavioralQuestions: {
      type: "array",
      description: "The behavioral questions that may be asked in the interview",
      items: {
        type: "object",
        properties: {
          behavioralQuestion: {
            type: "string",
            description: "The behavioral question that may be asked in the interview",
          },
          intention: {
            type: "string",
            description: "The intention behind the behavioral question",
          },
          answer: {
            type: "string",
            description: "The answer to the behavioral question",
          },
        },
        required: ["behavioralQuestion", "intention", "answer"],
      },
    },
    skillGaps: {
      type: "array",
      description: "Skill gaps identified between the resume and job description",
      items: {
        type: "object",
        properties: {
          skill: {
            type: "string",
            description: "The skill which the candidate is lacking",
          },
          severity: {
            type: "string",
            enum: ["low", "medium", "high"],
            description: "The severity of the skill gap",
          },
        },
        required: ["skill", "severity"],
      },
    },
    preparationPlan: {
      type: "array",
      description: "Day-by-day preparation plan for the candidate",
      items: {
        type: "object",
        properties: {
          day: {
            type: "number",
            description: "The day number of the preparation plan",
          },
          focusArea: {
            type: "string",
            description: "The main focus area for this day",
          },
          tasks: {
            type: "array",
            description: "Specific tasks to complete on this day",
            items: { type: "string" },
          },
        },
        required: ["day", "focusArea", "tasks"],
      },
    },
  },
  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
  ],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateInterviewReport({
  resumeBase64,
  resumeMimeType,
  resume,
  selfDescribe,
  jobDescribe,
}) {
  const contents = [];

  if (resumeBase64) {
    contents.push({
      inlineData: {
        data: resumeBase64,
        mimeType: resumeMimeType || "application/pdf",
      },
    });
    contents.push({
      text: `Generate an interview report based on the attached resume PDF and the following information:

Self-description: ${selfDescribe}

Job description: ${jobDescribe}`,
    });
  } else {
    contents.push({
      text: `Generate an interview report based on the following information:

Resume: ${resume || ""}

Self-description: ${selfDescribe}

Job description: ${jobDescribe}`,
    });
  }

  const maxRetries = 3;
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents,
        config: {
          responseMimeType: "application/json",
          responseJsonSchema: interviewReportJsonSchema,
        },
      });

      return interviewReportSchema.parse(JSON.parse(response.text));
    } catch (err) {
      lastError = err;
      const msg = String(err?.message || "");
      const isTemporary =
        err?.status === 503 || msg.includes("503") || msg.includes("UNAVAILABLE");

      if (!isTemporary || attempt === maxRetries) {
        throw err;
      }

      const delay = attempt * 2000;
      console.warn(
        `gemini-3.5-flash-lite returned 503 (attempt ${attempt}/${maxRetries}). Retrying in ${delay}ms...`
      );
      await sleep(delay);
    }
  }

  throw lastError;
}

export default generateInterviewReport;