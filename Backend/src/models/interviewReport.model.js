import mongoose from 'mongoose';

const technicalQuestionsSchema = new mongoose.Schema({
          technicalQuestion: {
            type: String,
            required: [true, 'Technical question is required']
          },
          intention: {
            type: String,
            required: [true, 'Intention is required']
          },
          answer: {
            type: String,
            required: [true, 'Answer is required']
          },

} ,{ _id: false});

const behavioralQuestionsSchema = new mongoose.Schema({
          behavioralQuestion: {
            type: String,
            required: [true, 'Behavioral question is required']
          },
          intention: {
            type: String,
            required: [true, 'Intention is required']
          },
          answer: {
            type: String,
            required: [true, 'Answer is required']
          },

} ,{ _id: false}

)

const skillGaps = new mongoose.Schema({
          skill: {
            type: String,
            required: [true, 'Skill is required']
          },
          severity: {
                    type: String,
                    enum: ['low', 'medium', 'high'],
                    required: [true, 'Severity is required']
          }
})

const preprationplanSchema = new mongoose.Schema({
          day: {
            type: Number,
            required: [true, 'Day is required']
          },
          focusArea: {
                    type: String,
                    required: [true, 'Focus area is required']
          },
          tasks:[{
            type: String,
            required: [true, 'Task is required']
          }]
}) 

const interviewReportSchema = new mongoose.Schema({
          jobDescribe: {
            type: String,
            required: [true, 'Job Describe is required']
          },
          resume: {
                    type: String,
          },
          selfDescribe: {
            type: String,
            required: true
          },
          matchScore: {
            type: Number,
            min: [0, 'Match score must be at least 0'],
            max: [100, 'Match score cannot exceed 100']
          },
          technicalQuestions: [technicalQuestionsSchema],
          behavioralQuestions: [behavioralQuestionsSchema],
          skillGaps: [skillGaps],
          preparationPlan: [preprationplanSchema],
          user:{
                    type: mongoose.Schema.Types.ObjectId,
                    ref:'users'
          }

});

const interviewReportmodel = mongoose.model('interviewReportSchema', interviewReportSchema);

export default interviewReportmodel;