/**
 * Error handling utilities for QuizGen SDK
 */

export class QuizGenError extends Error {
  constructor(message, type, details = {}) {
    super(message);
    this.name = 'QuizGenError';
    this.type = type;
    this.details = details;
    this.timestamp = new Date().toISOString();
  }
}

export const ErrorTypes = {
  API_ERROR: 'API_ERROR',
  PARSE_ERROR: 'PARSE_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  CONFIG_ERROR: 'CONFIG_ERROR',
  CONTENT_ERROR: 'CONTENT_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR'
};

export const ErrorMessages = {
  NO_API_KEY: 'API key is required. Please provide a valid Gemini API key.',
  INVALID_API_KEY: 'Invalid API key. Please check your Gemini API key.',
  RATE_LIMIT: 'API rate limit exceeded. Please try again later.',
  NETWORK_ERROR: 'Network error occurred. Please check your connection.',
  NO_CONTENT: 'No content found on the page to generate a quiz.',
  PARSE_ERROR: 'Failed to parse quiz data from API response.',
  TIMEOUT: 'Request timed out. Please try again.',
  GENERIC: 'An unexpected error occurred. Please try again.'
};

export function handleError(error) {
  console.error('[QuizGen Error]', error);

  // Map error types to user-friendly messages
  let userMessage = ErrorMessages.GENERIC;
  let errorType = ErrorTypes.API_ERROR;

  if (error instanceof QuizGenError) {
    return {
      message: error.message,
      type: error.type,
      details: error.details
    };
  }

  // HTTP errors
  if (error.status === 401 || error.status === 403) {
    userMessage = ErrorMessages.INVALID_API_KEY;
    errorType = ErrorTypes.API_ERROR;
  } else if (error.status === 429) {
    userMessage = ErrorMessages.RATE_LIMIT;
    errorType = ErrorTypes.API_ERROR;
  } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
    userMessage = ErrorMessages.NETWORK_ERROR;
    errorType = ErrorTypes.NETWORK_ERROR;
  } else if (error.name === 'SyntaxError') {
    userMessage = ErrorMessages.PARSE_ERROR;
    errorType = ErrorTypes.PARSE_ERROR;
  }

  return {
    message: userMessage,
    type: errorType,
    details: { originalError: error.message }
  };
}
