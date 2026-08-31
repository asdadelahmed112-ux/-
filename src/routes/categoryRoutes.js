const express = require('express');
const { body } = require('express-validator');
const { getCategories, createCategory } = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.route('/')
  .get(getCategories)
  .post(protect, authorize('admin'), [
    body('name', 'Category name is required').notEmpty(),
    validate
  ], createCategory);

module.exports = router;
