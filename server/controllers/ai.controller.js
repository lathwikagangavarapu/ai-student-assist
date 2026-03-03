/**
 * AI Controller - Handles AI-related requests
 * Routes requests to AI service and formats responses
 */

const aiService = require('../services/ai.service');

// Valid modes
const VALID_MODES = ['explain', 'mcq', 'summarize', 'improve'];

/**
 * Generate AI response based on user input and mode
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware
 */
const generateResponse = async (req, res, next) => {
  try {
    const { prompt, mode } = req.body;

    // Validate mode
    if (!VALID_MODES.includes(mode)) {
      return res.status(400).json({
        success: false,
        message: `Invalid mode. Must be one of: ${VALID_MODES.join(', ')}`
      });
    }

    // Call AI service (NOT raw user input - we pass through our prompt builder)
    const result = await aiService.generate(prompt, mode);

    res.json(result);

  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateResponse
};
