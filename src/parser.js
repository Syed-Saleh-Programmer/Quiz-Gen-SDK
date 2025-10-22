/**
 * Response parser and validator for quiz data
 */

import { QuizGenError, ErrorTypes, ErrorMessages } from './errors.js';

/**
 * Parses Gemini API response and extracts quiz data
 * @param {Object} apiResponse - Raw API response
 * @returns {Object} Parsed quiz data
 */
export function parseQuizResponse(apiResponse) {
  try {
    // Extract text from Gemini response structure
    const candidates = apiResponse?.candidates;
    if (!candidates || !Array.isArray(candidates) || candidates.length === 0) {
      throw new Error('No candidates in API response');
    }

    const content = candidates[0]?.content;
    if (!content) {
      throw new Error('No content in candidate');
    }

    const parts = content?.parts;
    if (!parts || !Array.isArray(parts) || parts.length === 0) {
      throw new Error('No parts in content');
    }

    let text = parts[0]?.text;
    if (!text) {
      throw new Error('No text in parts');
    }

    // Clean up the text (remove markdown code blocks if present)
    text = text.trim();
    
    // Remove markdown code block markers
    text = text.replace(/```json\s*/g, '');
    text = text.replace(/```\s*/g, '');
    text = text.trim();

    // Try to parse as JSON
    let quizData;
    try {
      quizData = JSON.parse(text);
    } catch (jsonError) {
      // Attempt to extract JSON from text
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        quizData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not extract valid JSON from response');
      }
    }

    // Validate the quiz data structure
    const validation = validateQuizData(quizData);
    if (!validation.valid) {
      throw new Error(validation.errors.join('; '));
    }

    return quizData;

  } catch (error) {
    console.error('Parse error:', error);
    throw new QuizGenError(
      ErrorMessages.PARSE_ERROR,
      ErrorTypes.PARSE_ERROR,
      { originalError: error.message, response: apiResponse }
    );
  }
}

/**
 * Validates quiz data structure
 * @param {Object} quizData - Parsed quiz data
 * @returns {Object} Validation result
 */
export function validateQuizData(quizData) {
  const errors = [];

  if (!quizData || typeof quizData !== 'object') {
    errors.push('Quiz data must be an object');
    return { valid: false, errors };
  }

  if (!quizData.questions || !Array.isArray(quizData.questions)) {
    errors.push('Quiz data must contain a "questions" array');
    return { valid: false, errors };
  }

  if (quizData.questions.length === 0) {
    errors.push('Questions array cannot be empty');
    return { valid: false, errors };
  }

  // Validate each question
  quizData.questions.forEach((q, index) => {
    if (!q.question || typeof q.question !== 'string') {
      errors.push(`Question ${index + 1}: Missing or invalid question text`);
    }

    if (!q.options || !Array.isArray(q.options)) {
      errors.push(`Question ${index + 1}: Missing or invalid options array`);
    } else {
      if (q.options.length < 2) {
        errors.push(`Question ${index + 1}: Must have at least 2 options`);
      }

      q.options.forEach((opt, optIndex) => {
        if (typeof opt !== 'string' || opt.trim() === '') {
          errors.push(`Question ${index + 1}, Option ${optIndex + 1}: Invalid option text`);
        }
      });
    }

    if (!q.correct || typeof q.correct !== 'string') {
      errors.push(`Question ${index + 1}: Missing or invalid correct answer`);
    } else if (q.options && !q.options.includes(q.correct)) {
      errors.push(`Question ${index + 1}: Correct answer must match one of the options`);
    }
  });

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Sanitizes quiz data for safe rendering
 * @param {Object} quizData - Quiz data to sanitize
 * @returns {Object} Sanitized quiz data
 */
export function sanitizeQuizData(quizData) {
  return {
    questions: quizData.questions.map(q => ({
      question: sanitizeText(q.question),
      options: q.options.map(opt => sanitizeText(opt)),
      correct: sanitizeText(q.correct)
    }))
  };
}

/**
 * Sanitizes text to prevent XSS
 * @param {string} text - Text to sanitize
 * @returns {string} Sanitized text
 */
function sanitizeText(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
