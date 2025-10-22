/**
 * QuizGen.js - Main Entry Point
 * AI-Powered Quiz Generator SDK
 */

import { Config } from './config.js';
import { extractPageContent, validateContent } from './extractor.js';
import { generateQuiz } from './api/gemini.js';
import { parseQuizResponse, sanitizeQuizData } from './parser.js';
import { handleError, QuizGenError, ErrorTypes } from './errors.js';
import { Button } from './ui/button.js';
import { Modal } from './ui/modal.js';
import { QuizRenderer } from './ui/quiz.js';
import styles from './styles.css?inline';

class QuizGenSDK {
  constructor() {
    this.config = null;
    this.button = null;
    this.modal = null;
    this.quizRenderer = null;
    this.currentQuizData = null;
    this.isInitialized = false;
  }

  /**
   * Initialize QuizGen SDK
   * @param {string} apiKey - Gemini API key
   * @param {Object} options - Configuration options
   */
  init(apiKey, options = {}) {
    if (this.isInitialized) {
      console.warn('[QuizGen] Already initialized');
      return;
    }

    // Inject styles
    this.injectStyles();

    // Create configuration
    this.config = new Config({
      ...options,
      apiKey: apiKey || options.apiKey
    });

    // Validate configuration
    const validation = this.config.validate();
    if (!validation.valid) {
      console.error('[QuizGen] Configuration errors:', validation.errors);
      throw new QuizGenError(
        validation.errors.join('; '),
        ErrorTypes.CONFIG_ERROR
      );
    }

    // Initialize UI components
    if (this.config.get('autoInject')) {
      this.button = new Button(
        this.config.getAll(),
        this.handleGenerateQuiz.bind(this)
      );
      this.button.inject();
    }

    this.modal = new Modal();

    // Expose methods globally for onclick handlers
    window.QuizGen = window.QuizGen || {};
    window.QuizGen._closeModal = this.closeModal.bind(this);
    window.QuizGen._submitQuiz = this.handleSubmitQuiz.bind(this);
    window.QuizGen._handleAnswer = this.handleAnswer.bind(this);
    window.QuizGen._retakeQuiz = this.handleRetakeQuiz.bind(this);

    this.isInitialized = true;

    if (this.config.get('debug')) {
      console.log('[QuizGen] Initialized with config:', this.config.getAll());
    }
  }

  /**
   * Inject CSS styles into the page
   */
  injectStyles() {
    if (document.getElementById('quizgen-styles')) {
      return; // Styles already injected
    }

    const styleElement = document.createElement('style');
    styleElement.id = 'quizgen-styles';
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);
  }

  /**
   * Handle quiz generation
   */
  async handleGenerateQuiz() {
    try {
      // Open modal with loading state
      this.modal.open();
      this.modal.showLoading('Analyzing page content...');

      // Extract content from page
      const content = extractPageContent(this.config.get('maxContentLength'));

      // Validate content
      const contentValidation = validateContent(content);
      if (!contentValidation.valid) {
        throw new QuizGenError(
          contentValidation.message,
          ErrorTypes.CONTENT_ERROR
        );
      }

      // Update loading message
      this.modal.showLoading('Generating quiz questions...');

      // Call Gemini API
      const apiResponse = await generateQuiz(
        content,
        this.config.get('apiKey'),
        {
          maxQuestions: this.config.get('maxQuestions'),
          optionsPerQuestion: this.config.get('optionsPerQuestion'),
          timeout: this.config.get('timeout')
        }
      );

      // Parse response
      const quizData = parseQuizResponse(apiResponse);

      // Sanitize data
      const sanitizedQuizData = sanitizeQuizData(quizData);

      // Store quiz data
      this.currentQuizData = sanitizedQuizData;

      // Render quiz
      this.renderQuiz(sanitizedQuizData);

    } catch (error) {
      const errorInfo = handleError(error);
      this.modal.showError(errorInfo.message);

      if (this.config.get('debug')) {
        console.error('[QuizGen] Error:', errorInfo);
      }
    }
  }

  /**
   * Render quiz in modal
   */
  renderQuiz(quizData) {
    this.quizRenderer = new QuizRenderer(quizData);
    const quizHTML = this.quizRenderer.render();
    this.modal.setContent(quizHTML);
  }

  /**
   * Handle answer selection
   */
  handleAnswer(questionIndex, answer) {
    if (this.quizRenderer) {
      this.quizRenderer.handleAnswer(questionIndex, answer);
    }
  }

  /**
   * Handle quiz submission
   */
  handleSubmitQuiz() {
    if (!this.quizRenderer) return;

    // Validate that all questions are answered
    const validation = this.quizRenderer.validateSubmission();
    if (!validation.valid) {
      alert(validation.message);
      return;
    }

    // Show results
    const resultsHTML = this.quizRenderer.renderResults();
    this.modal.setContent(resultsHTML);
  }

  /**
   * Handle retake quiz
   */
  handleRetakeQuiz() {
    if (this.currentQuizData) {
      this.renderQuiz(this.currentQuizData);
    }
  }

  /**
   * Close modal
   */
  closeModal() {
    this.modal.close();
    this.quizRenderer = null;
    this.currentQuizData = null;
  }

  /**
   * Manual quiz generation (for programmatic use)
   */
  async generateQuiz() {
    await this.handleGenerateQuiz();
  }

  /**
   * Destroy the SDK instance
   */
  destroy() {
    if (this.button) {
      this.button.remove();
    }
    if (this.modal) {
      this.modal.destroy();
    }
    this.isInitialized = false;
  }
}

// Auto-initialization if script tag has data-api-key attribute
function autoInit() {
  if (typeof document === 'undefined') return;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
    return;
  }

  // Find script tag with data-api-key
  const scripts = document.getElementsByTagName('script');
  for (let script of scripts) {
    const apiKey = script.getAttribute('data-api-key');
    if (apiKey && script.src.includes('quizgen')) {
      const sdk = new QuizGenSDK();
      
      // Get other data attributes for configuration
      const options = {};
      const buttonText = script.getAttribute('data-button-text');
      const buttonPosition = script.getAttribute('data-button-position');
      const primaryColor = script.getAttribute('data-primary-color');
      const maxQuestions = script.getAttribute('data-max-questions');

      if (buttonText) options.buttonText = buttonText;
      if (buttonPosition) options.buttonPosition = buttonPosition;
      if (primaryColor) options.primaryColor = primaryColor;
      if (maxQuestions) options.maxQuestions = parseInt(maxQuestions);

      sdk.init(apiKey, options);
      
      // Expose globally
      window.QuizGen = sdk;
      break;
    }
  }
}

// Run auto-initialization
autoInit();

// Export for manual initialization
export default QuizGenSDK;

// Also expose as named export
export { QuizGenSDK };
