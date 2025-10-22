/**
 * Configuration management for QuizGen SDK
 */

export const DEFAULT_CONFIG = {
  // API settings
  apiKey: null,
  apiEndpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
  
  // Content settings
  maxContentLength: 5000,
  maxQuestions: 5,
  optionsPerQuestion: 4,
  
  // UI customization
  buttonText: 'Create Quiz',
  buttonPosition: 'bottom-right', // bottom-right, bottom-left, top-right, top-left
  primaryColor: '#007bff',
  
  // Behavior
  autoInject: true,
  timeout: 10000, // 10 seconds
  
  // Debug
  debug: false
};

export class Config {
  constructor(userConfig = {}) {
    this.config = { ...DEFAULT_CONFIG, ...userConfig };
  }

  get(key) {
    return this.config[key];
  }

  set(key, value) {
    this.config[key] = value;
  }

  getAll() {
    return { ...this.config };
  }

  validate() {
    const errors = [];

    if (!this.config.apiKey || typeof this.config.apiKey !== 'string') {
      errors.push('API key is required and must be a string');
    }

    if (this.config.maxQuestions < 1 || this.config.maxQuestions > 20) {
      errors.push('maxQuestions must be between 1 and 20');
    }

    if (this.config.optionsPerQuestion < 2 || this.config.optionsPerQuestion > 6) {
      errors.push('optionsPerQuestion must be between 2 and 6');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
}
