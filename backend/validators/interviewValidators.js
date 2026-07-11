const { body, query } = require('express-validator');
const Interview = require('../models/Interview');

const interviewValidator = [
  body('company').trim().notEmpty().withMessage('Company name is required'),
  body('role').trim().notEmpty().withMessage('Role is required'),
  body('interviewDate')
    .notEmpty().withMessage('Interview date is required')
    .isISO8601().withMessage('Interview date must be a valid date'),
  body('difficulty')
    .optional()
    .isIn(Interview.DIFFICULTIES).withMessage('Invalid difficulty value'),
  body('result')
    .optional()
    .isIn(Interview.RESULTS).withMessage('Invalid result value'),
  body('notes').optional().trim(),
  body('rounds').optional().isArray().withMessage('Rounds must be an array'),
  body('rounds.*.roundType')
    .optional()
    .isIn(Interview.ROUND_TYPES).withMessage('Invalid round type'),
  body('rounds.*.difficulty')
    .optional()
    .isIn(Interview.DIFFICULTIES).withMessage('Invalid round difficulty'),
  body('rounds.*.questions').optional().isArray().withMessage('Questions must be an array'),
  body('rounds.*.questions.*.question')
    .optional()
    .trim()
    .notEmpty().withMessage('Question text cannot be empty'),
];

const searchValidator = [
  query('q').optional().trim(),
  query('difficulty').optional().isIn(Interview.DIFFICULTIES),
  query('result').optional().isIn(Interview.RESULTS),
];

module.exports = { interviewValidator, searchValidator };
