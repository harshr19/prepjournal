const mongoose = require('mongoose');

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const ROUND_TYPES = ['Online Assessment', 'Technical', 'HR', 'System Design', 'Behavioral'];
const RESULTS = ['Offer', 'Rejected', 'In Progress', 'No Response'];

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
    },
    myAnswer: {
      type: String,
      trim: true,
      default: '',
    },
    topic: {
      type: String,
      trim: true,
      default: '',
    },
    difficulty: {
      type: String,
      enum: DIFFICULTIES,
      default: 'Medium',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: true, timestamps: false }
);

const roundSchema = new mongoose.Schema(
  {
    roundType: {
      type: String,
      enum: ROUND_TYPES,
      required: [true, 'Round type is required'],
    },
    difficulty: {
      type: String,
      enum: DIFFICULTIES,
      default: 'Medium',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    questions: {
      type: [questionSchema],
      default: [],
    },
  },
  { _id: true, timestamps: false }
);

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    interviewDate: {
      type: Date,
      required: [true, 'Interview date is required'],
    },
    difficulty: {
      type: String,
      enum: DIFFICULTIES,
      default: 'Medium',
    },
    result: {
      type: String,
      enum: RESULTS,
      default: 'In Progress',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    rounds: {
      type: [roundSchema],
      default: [],
    },
  },
  { timestamps: true }
);

interviewSchema.index({ company: 'text', role: 'text', 'rounds.questions.topic': 'text' });

interviewSchema.statics.DIFFICULTIES = DIFFICULTIES;
interviewSchema.statics.ROUND_TYPES = ROUND_TYPES;
interviewSchema.statics.RESULTS = RESULTS;

module.exports = mongoose.model('Interview', interviewSchema);
