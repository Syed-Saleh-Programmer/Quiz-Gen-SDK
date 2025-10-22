/**
 * Button component for QuizGen
 */

import styles from '../styles.css?inline';

export class Button {
  constructor(config, onClick) {
    this.config = config;
    this.onClick = onClick;
    this.button = null;
    this.isLoading = false;
  }

  inject() {
    // Create button element
    this.button = document.createElement('button');
    this.button.className = `quizgen-button ${this.config.buttonPosition}`;
    this.button.textContent = this.config.buttonText;
    this.button.setAttribute('aria-label', 'Create AI-powered quiz');
    
    // Add click handler
    this.button.addEventListener('click', this.handleClick.bind(this));

    // Inject into DOM
    document.body.appendChild(this.button);
  }

  async handleClick(e) {
    e.preventDefault();
    if (this.isLoading) return;

    this.setLoading(true);
    try {
      await this.onClick();
    } catch (error) {
      console.error('[QuizGen] Button click error:', error);
    } finally {
      this.setLoading(false);
    }
  }

  setLoading(loading) {
    this.isLoading = loading;
    if (loading) {
      this.button.disabled = true;
      const spinner = document.createElement('span');
      spinner.className = 'quizgen-spinner';
      this.button.innerHTML = '';
      this.button.appendChild(spinner);
      this.button.appendChild(document.createTextNode('Generating...'));
    } else {
      this.button.disabled = false;
      this.button.textContent = this.config.buttonText;
    }
  }

  remove() {
    if (this.button && this.button.parentNode) {
      this.button.parentNode.removeChild(this.button);
    }
  }
}
