/**
 * Modal component for QuizGen
 */

export class Modal {
  constructor() {
    this.backdrop = null;
    this.modal = null;
    this.isOpen = false;
    this.focusableElements = [];
    this.firstFocusableElement = null;
    this.lastFocusableElement = null;
  }

  create() {
    // Create backdrop
    this.backdrop = document.createElement('div');
    this.backdrop.className = 'quizgen-backdrop';
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) {
        this.close();
      }
    });

    // Create modal
    this.modal = document.createElement('div');
    this.modal.className = 'quizgen-modal';
    this.modal.setAttribute('role', 'dialog');
    this.modal.setAttribute('aria-modal', 'true');
    this.modal.setAttribute('aria-labelledby', 'quizgen-modal-title');

    this.backdrop.appendChild(this.modal);

    return this.modal;
  }

  setContent(contentHTML) {
    if (this.modal) {
      this.modal.innerHTML = contentHTML;
      this.setupFocusTrap();
    }
  }

  open() {
    if (!this.backdrop) {
      this.create();
    }

    document.body.appendChild(this.backdrop);
    this.isOpen = true;

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Add keyboard handlers
    document.addEventListener('keydown', this.handleKeyDown);

    // Focus first element
    setTimeout(() => {
      if (this.firstFocusableElement) {
        this.firstFocusableElement.focus();
      }
    }, 100);
  }

  close() {
    if (this.backdrop && this.backdrop.parentNode) {
      this.backdrop.parentNode.removeChild(this.backdrop);
    }

    this.isOpen = false;

    // Restore body scroll
    document.body.style.overflow = '';

    // Remove keyboard handlers
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  handleKeyDown = (e) => {
    if (!this.isOpen) return;

    // ESC key closes modal
    if (e.key === 'Escape') {
      this.close();
      return;
    }

    // Tab key for focus trap
    if (e.key === 'Tab') {
      if (this.focusableElements.length === 0) return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === this.firstFocusableElement) {
          e.preventDefault();
          this.lastFocusableElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === this.lastFocusableElement) {
          e.preventDefault();
          this.firstFocusableElement.focus();
        }
      }
    }
  };

  setupFocusTrap() {
    if (!this.modal) return;

    const focusableSelectors = [
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      'a[href]',
      '[tabindex]:not([tabindex="-1"])'
    ];

    this.focusableElements = Array.from(
      this.modal.querySelectorAll(focusableSelectors.join(','))
    );

    if (this.focusableElements.length > 0) {
      this.firstFocusableElement = this.focusableElements[0];
      this.lastFocusableElement = this.focusableElements[this.focusableElements.length - 1];
    }
  }

  showLoading(message = 'Generating quiz...') {
    const loadingHTML = `
      <div class="quizgen-loading">
        <div class="quizgen-loading-spinner"></div>
        <div class="quizgen-loading-text">${message}</div>
      </div>
    `;
    this.setContent(loadingHTML);
  }

  showError(message) {
    const errorHTML = `
      <div class="quizgen-modal-header">
        <h2 class="quizgen-modal-title" id="quizgen-modal-title">Error</h2>
        <button class="quizgen-close-button" aria-label="Close" onclick="window.QuizGen._closeModal()">×</button>
      </div>
      <div class="quizgen-modal-body">
        <div class="quizgen-error">
          ${message}
        </div>
      </div>
      <div class="quizgen-modal-footer">
        <button class="quizgen-btn quizgen-btn-secondary" onclick="window.QuizGen._closeModal()">Close</button>
      </div>
    `;
    this.setContent(errorHTML);
  }

  destroy() {
    this.close();
    this.backdrop = null;
    this.modal = null;
  }
}
