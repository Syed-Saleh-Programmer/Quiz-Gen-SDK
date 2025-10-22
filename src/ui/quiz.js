/**
 * Quiz renderer component
 */

export class QuizRenderer {
  constructor(quizData, onSubmit) {
    this.quizData = quizData;
    this.onSubmit = onSubmit;
    this.userAnswers = {};
  }

  render() {
    const questionsHTML = this.quizData.questions.map((q, index) => 
      this.renderQuestion(q, index)
    ).join('');

    return `
      <div class="quizgen-modal-header">
        <h2 class="quizgen-modal-title" id="quizgen-modal-title">Quiz Challenge</h2>
        <button class="quizgen-close-button" aria-label="Close" onclick="window.QuizGen._closeModal()">×</button>
      </div>
      <div class="quizgen-modal-body">
        <form id="quizgen-form">
          ${questionsHTML}
        </form>
      </div>
      <div class="quizgen-modal-footer">
        <button type="button" class="quizgen-btn quizgen-btn-secondary" onclick="window.QuizGen._closeModal()">Cancel</button>
        <button type="button" class="quizgen-btn quizgen-btn-primary" onclick="window.QuizGen._submitQuiz()">Submit Quiz</button>
      </div>
    `;
  }

  renderQuestion(question, index) {
    const optionsHTML = question.options.map((option, optIndex) => `
      <label class="quizgen-option" for="q${index}-opt${optIndex}">
        <input 
          type="radio" 
          id="q${index}-opt${optIndex}" 
          name="question-${index}" 
          value="${this.escapeHtml(option)}"
          onchange="window.QuizGen._handleAnswer(${index}, '${this.escapeHtml(option)}')"
        />
        <span class="quizgen-option-label">${option}</span>
      </label>
    `).join('');

    return `
      <div class="quizgen-question">
        <div class="quizgen-question-header">
          <span class="quizgen-question-number">Question ${index + 1} of ${this.quizData.questions.length}</span>
        </div>
        <div class="quizgen-question-text">${question.question}</div>
        <div class="quizgen-options">
          ${optionsHTML}
        </div>
      </div>
    `;
  }

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }

  handleAnswer(questionIndex, answer) {
    this.userAnswers[questionIndex] = answer;
  }

  calculateResults() {
    let correct = 0;
    const total = this.quizData.questions.length;

    this.quizData.questions.forEach((question, index) => {
      const userAnswer = this.userAnswers[index];
      if (userAnswer === question.correct) {
        correct++;
      }
    });

    return {
      correct,
      total,
      percentage: Math.round((correct / total) * 100)
    };
  }

  renderResults() {
    const results = this.calculateResults();
    
    const questionsWithAnswersHTML = this.quizData.questions.map((q, index) => {
      const userAnswer = this.userAnswers[index];
      const isCorrect = userAnswer === q.correct;

      const optionsHTML = q.options.map(option => {
        let className = 'quizgen-option';
        if (option === q.correct) {
          className += ' correct';
        } else if (option === userAnswer && !isCorrect) {
          className += ' incorrect';
        }

        return `
          <div class="${className}">
            <span class="quizgen-option-label">
              ${option}
              ${option === q.correct ? ' ✓' : ''}
              ${option === userAnswer && !isCorrect ? ' ✗' : ''}
            </span>
          </div>
        `;
      }).join('');

      return `
        <div class="quizgen-question">
          <div class="quizgen-question-header">
            <span class="quizgen-question-number">Question ${index + 1}</span>
            <span style="color: ${isCorrect ? 'var(--quizgen-success-color)' : 'var(--quizgen-error-color)'}">
              ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
            </span>
          </div>
          <div class="quizgen-question-text">${q.question}</div>
          <div class="quizgen-options">
            ${optionsHTML}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="quizgen-modal-header">
        <h2 class="quizgen-modal-title" id="quizgen-modal-title">Quiz Results</h2>
        <button class="quizgen-close-button" aria-label="Close" onclick="window.QuizGen._closeModal()">×</button>
      </div>
      <div class="quizgen-modal-body">
        <div class="quizgen-results">
          <div class="quizgen-score">${results.percentage}%</div>
          <div class="quizgen-score-label">
            You got ${results.correct} out of ${results.total} questions correct!
          </div>
        </div>
        ${questionsWithAnswersHTML}
      </div>
      <div class="quizgen-modal-footer">
        <button class="quizgen-btn quizgen-btn-secondary" onclick="window.QuizGen._retakeQuiz()">Retake Quiz</button>
        <button class="quizgen-btn quizgen-btn-primary" onclick="window.QuizGen._closeModal()">Close</button>
      </div>
    `;
  }

  validateSubmission() {
    const answeredCount = Object.keys(this.userAnswers).length;
    const totalQuestions = this.quizData.questions.length;

    if (answeredCount < totalQuestions) {
      return {
        valid: false,
        message: `Please answer all questions. ${answeredCount}/${totalQuestions} answered.`
      };
    }

    return { valid: true };
  }
}
