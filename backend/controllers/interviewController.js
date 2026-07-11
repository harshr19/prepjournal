const Interview = require('../models/Interview');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const buildStats = (interviews) => {
  const totalInterviews = interviews.length;
  const companies = new Set(interviews.map((i) => i.company.toLowerCase()));
  const offers = interviews.filter((i) => i.result === 'Offer').length;
  const rejections = interviews.filter((i) => i.result === 'Rejected').length;

  return {
    totalInterviews,
    companiesInterviewed: companies.size,
    offers,
    rejections,
  };
};

const getInterviews = asyncHandler(async (req, res) => {
  const { difficulty, result, sort } = req.query;

  const filter = { user: req.user._id };
  if (difficulty) filter.difficulty = difficulty;
  if (result) filter.result = result;

  const sortOption = sort === 'oldest' ? { interviewDate: 1 } : { interviewDate: -1 };

  const interviews = await Interview.find(filter).sort(sortOption);
  const allInterviews = await Interview.find({ user: req.user._id });
  const stats = buildStats(allInterviews);

  res
    .status(200)
    .json(new ApiResponse(200, { interviews, stats }, 'Interviews fetched successfully'));
});

const getInterview = asyncHandler(async (req, res) => {
  const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
  if (!interview) {
    throw new ApiError(404, 'Interview not found');
  }
  res.status(200).json(new ApiResponse(200, { interview }, 'Interview fetched successfully'));
});

const createInterview = asyncHandler(async (req, res) => {
  const { company, role, interviewDate, difficulty, result, notes, rounds } = req.body;

  const interview = await Interview.create({
    user: req.user._id,
    company,
    role,
    interviewDate,
    difficulty,
    result,
    notes,
    rounds: rounds || [],
  });

  res.status(201).json(new ApiResponse(201, { interview }, 'Interview created successfully'));
});

const updateInterview = asyncHandler(async (req, res) => {
  const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
  if (!interview) {
    throw new ApiError(404, 'Interview not found');
  }

  const fields = ['company', 'role', 'interviewDate', 'difficulty', 'result', 'notes', 'rounds'];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      interview[field] = req.body[field];
    }
  });

  await interview.save();

  res.status(200).json(new ApiResponse(200, { interview }, 'Interview updated successfully'));
});

const deleteInterview = asyncHandler(async (req, res) => {
  const interview = await Interview.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!interview) {
    throw new ApiError(404, 'Interview not found');
  }
  res.status(200).json(new ApiResponse(200, {}, 'Interview deleted successfully'));
});

const searchInterviews = asyncHandler(async (req, res) => {
  const { q } = req.query;

  const filter = { user: req.user._id };

  if (q && q.trim()) {
    const regex = new RegExp(q.trim(), 'i');
    filter.$or = [
      { company: regex },
      { role: regex },
      { 'rounds.questions.topic': regex },
    ];
  }

  const interviews = await Interview.find(filter).sort({ interviewDate: -1 });

  res.status(200).json(new ApiResponse(200, { interviews }, 'Search results fetched successfully'));
});

module.exports = {
  getInterviews,
  getInterview,
  createInterview,
  updateInterview,
  deleteInterview,
  searchInterviews,
};
