/**
 * AI Routes - Express router for AI endpoints
 * Handles validation and delegates to controller
 */

const express = require('express');
const { body, validationResult } = require('express-validator');
const aiController = require('../controllers/ai.controller');

const router = express.Router();

// Valid modes
const VALID_MODES = ['explain', 'mcq', 'summarize', 'improve'];

/**
 * POST /api/ai/generate
 * Generate AI response based on user input and mode
 * 
 * Request body:
 * {
 *   prompt: string (required, min 2 chars),
 *   mode: string (required, must be one of: explain, mcq, summarize, improve)
 * }
 */
router.post(
  '/generate',
  [
    body('prompt')
      .trim()
      .notEmpty()
      .withMessage('Prompt is required')
      .isLength({ min: 2 })
      .withMessage('Prompt must be at least 2 characters'),
    body('mode')
      .trim()
      .notEmpty()
      .withMessage('Mode is required')
      .isIn(VALID_MODES)
      .withMessage(`Invalid mode. Must be one of: ${VALID_MODES.join(', ')}`)
  ],
  (req, res, next) => {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }
    // Pass to controller
    aiController.generateResponse(req, res, next);
  }
);

module.exports = router;
