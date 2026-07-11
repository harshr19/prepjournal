const express = require('express');
const {
  getInterviews,
  getInterview,
  createInterview,
  updateInterview,
  deleteInterview,
  searchInterviews,
} = require('../controllers/interviewController');
const { interviewValidator, searchValidator } = require('../validators/interviewValidators');
const validate = require('../middleware/validate');
const protect = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/search', searchValidator, validate, searchInterviews);
router.get('/', getInterviews);
router.get('/:id', getInterview);
router.post('/', interviewValidator, validate, createInterview);
router.put('/:id', interviewValidator, validate, updateInterview);
router.delete('/:id', deleteInterview);

module.exports = router;
