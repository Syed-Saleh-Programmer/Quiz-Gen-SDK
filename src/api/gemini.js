/**
 * Gemini API integration
 */

import { QuizGenError, ErrorTypes, ErrorMessages } from '../errors.js';

/**
 * Generates quiz questions using Gemini API
 * @param {string} content - The content to generate quiz from
 * @param {string} apiKey - Gemini API key
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} API response
 */
export async function generateQuiz(content, apiKey, options = {}) {
  const {
    maxQuestions = 5,
    optionsPerQuestion = 4,
    timeout = 10000
  } = options;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  // Construct the prompt
  const prompt = `Generate exactly ${maxQuestions} multiple-choice quiz questions based on the following content. 

IMPORTANT: Return ONLY a valid JSON object with no markdown formatting, no code blocks, no backticks, and no additional text. The response must be parseable JSON.

Required JSON format:
{
  "questions": [
    {
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct": "Option A"
    }
  ]
}

Rules:
1. Generate exactly ${maxQuestions} questions
2. Each question must have exactly ${optionsPerQuestion} options
3. The "correct" field must exactly match one of the options
4. Questions should test understanding, not just memory
5. Options should be plausible and not obviously wrong
6. Return ONLY the JSON object, nothing else

Content to generate quiz from:
${content}`;

  const requestBody = {
    contents: [{
      parts: [{
        text: prompt
      }]
    }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 2048,
    }
  };

  // Create abort controller for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 401 || response.status === 403) {
        throw new QuizGenError(
          ErrorMessages.INVALID_API_KEY,
          ErrorTypes.API_ERROR,
          { status: response.status, ...errorData }
        );
      } else if (response.status === 429) {
        throw new QuizGenError(
          ErrorMessages.RATE_LIMIT,
          ErrorTypes.API_ERROR,
          { status: response.status, ...errorData }
        );
      } else {
        throw new QuizGenError(
          `API request failed: ${response.statusText}`,
          ErrorTypes.API_ERROR,
          { status: response.status, ...errorData }
        );
      }
    }

    const data = await response.json();
    return data;

  } catch (error) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      throw new QuizGenError(
        ErrorMessages.TIMEOUT,
        ErrorTypes.TIMEOUT_ERROR
      );
    }

    if (error instanceof QuizGenError) {
      throw error;
    }

    throw new QuizGenError(
      ErrorMessages.NETWORK_ERROR,
      ErrorTypes.NETWORK_ERROR,
      { originalError: error.message }
    );
  }
}
