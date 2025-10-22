/**
 * DOM text extraction utilities
 */

/**
 * Extracts visible text content from the webpage
 * @param {number} maxLength - Maximum character length
 * @returns {string} Extracted text content
 */
export function extractPageContent(maxLength = 5000) {
  // Get the main content area (prioritize main, article, or body)
  const contentSelectors = [
    'main',
    'article',
    '[role="main"]',
    '.content',
    '.main-content',
    '#content',
    'body'
  ];

  let contentElement = null;
  for (const selector of contentSelectors) {
    contentElement = document.querySelector(selector);
    if (contentElement) break;
  }

  if (!contentElement) {
    contentElement = document.body;
  }

  // Clone the element to avoid modifying the actual DOM
  const clone = contentElement.cloneNode(true);

  // Remove unwanted elements
  const unwantedSelectors = [
    'script',
    'style',
    'noscript',
    'iframe',
    'nav',
    'header',
    'footer',
    '.advertisement',
    '.ad',
    '.sidebar',
    '[aria-hidden="true"]',
    '[style*="display: none"]',
    '[style*="visibility: hidden"]'
  ];

  unwantedSelectors.forEach(selector => {
    clone.querySelectorAll(selector).forEach(el => el.remove());
  });

  // Extract text content
  let text = clone.textContent || clone.innerText || '';

  // Clean up the text
  text = text
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/\n+/g, '\n') // Replace multiple newlines with single newline
    .trim();

  // Truncate to max length
  if (text.length > maxLength) {
    text = text.substring(0, maxLength);
    // Try to end at a sentence boundary
    const lastPeriod = text.lastIndexOf('.');
    const lastQuestion = text.lastIndexOf('?');
    const lastExclamation = text.lastIndexOf('!');
    const lastSentence = Math.max(lastPeriod, lastQuestion, lastExclamation);
    
    if (lastSentence > maxLength * 0.8) {
      text = text.substring(0, lastSentence + 1);
    }
  }

  return text;
}

/**
 * Validates if the extracted content is sufficient for quiz generation
 * @param {string} content - The extracted content
 * @returns {Object} Validation result with valid flag and message
 */
export function validateContent(content) {
  const minLength = 100; // Minimum characters needed for quiz generation
  const minWords = 20;

  if (!content || content.trim().length === 0) {
    return {
      valid: false,
      message: 'No content found on the page.'
    };
  }

  if (content.length < minLength) {
    return {
      valid: false,
      message: 'Insufficient content for quiz generation. Need at least 100 characters.'
    };
  }

  const wordCount = content.split(/\s+/).length;
  if (wordCount < minWords) {
    return {
      valid: false,
      message: 'Insufficient content for quiz generation. Need at least 20 words.'
    };
  }

  return {
    valid: true,
    message: 'Content is valid for quiz generation.'
  };
}
