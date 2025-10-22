# QuizGen.js Integration Guide

Complete documentation for integrating QuizGen.js into your web application.

## Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [Events & Callbacks](#events--callbacks)
- [Styling Guide](#styling-guide)
- [Security](#security)
- [Advanced Usage](#advanced-usage)

## Installation

### CDN (Quick Start)

The simplest way to add QuizGen to your site:

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Page</title>
</head>
<body>
  <!-- Your content here -->
  
  <script src="https://cdn.jsdelivr.net/npm/quizgen-sdk@latest/dist/quizgen.min.js" 
          data-api-key="YOUR_GEMINI_API_KEY"></script>
</body>
</html>
```

### NPM

For modern build setups:

```bash
npm install quizgen-sdk
```

```javascript
// ES6 Module
import QuizGenSDK from 'quizgen-sdk';

const quizGen = new QuizGenSDK();
quizGen.init('YOUR_API_KEY');
```

### Manual Download

Download the latest release from GitHub and host it yourself:

```html
<script src="/path/to/quizgen.min.js"></script>
```

## Configuration

### Configuration Object

```javascript
const config = {
  // Required
  apiKey: 'YOUR_GEMINI_API_KEY',
  
  // UI Customization
  buttonText: 'Create Quiz',           // Button label
  buttonPosition: 'bottom-right',      // bottom-right|bottom-left|top-right|top-left
  primaryColor: '#007bff',             // Theme color
  
  // Quiz Generation
  maxQuestions: 5,                     // Number of questions (1-20)
  optionsPerQuestion: 4,               // Options per question (2-6)
  maxContentLength: 5000,              // Max chars to extract
  
  // Behavior
  autoInject: true,                    // Auto-inject button
  timeout: 10000,                      // API timeout (ms)
  
  // Development
  debug: false                         // Enable console logs
};

quizGen.init(config.apiKey, config);
```

### Data Attributes

Configure via HTML attributes:

```html
<script src="quizgen.min.js"
        data-api-key="YOUR_KEY"
        data-button-text="📝 Quiz Me!"
        data-button-position="top-right"
        data-primary-color="#9b59b6"
        data-max-questions="10"></script>
```

## API Reference

### QuizGenSDK Class

#### `new QuizGenSDK()`

Creates a new SDK instance.

```javascript
const quizGen = new QuizGenSDK();
```

#### `init(apiKey, options)`

Initializes the SDK with configuration.

**Parameters:**
- `apiKey` (string): Your Gemini API key (required)
- `options` (object): Configuration options (optional)

**Returns:** void

**Throws:** `QuizGenError` if configuration is invalid

```javascript
quizGen.init('YOUR_API_KEY', {
  buttonText: 'Generate Quiz',
  maxQuestions: 7,
  debug: true
});
```

#### `generateQuiz()`

Programmatically triggers quiz generation.

**Returns:** Promise<void>

```javascript
// Manual trigger
document.getElementById('customButton').addEventListener('click', async () => {
  await quizGen.generateQuiz();
});
```

#### `destroy()`

Cleans up and removes all QuizGen elements.

**Returns:** void

```javascript
// Remove QuizGen completely
quizGen.destroy();
```

### Configuration Options

#### `apiKey` (required)

**Type:** `string`

Your Google Gemini API key. Get one from [Google AI Studio](https://makersuite.google.com/app/apikey).

```javascript
apiKey: 'AIzaSyC...'
```

#### `buttonText`

**Type:** `string`  
**Default:** `'Create Quiz'`

Text displayed on the quiz generation button.

```javascript
buttonText: '🎯 Take Quiz'
```

#### `buttonPosition`

**Type:** `'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'`  
**Default:** `'bottom-right'`

Position of the floating button.

```javascript
buttonPosition: 'top-left'
```

#### `primaryColor`

**Type:** `string` (CSS color)  
**Default:** `'#007bff'`

Primary color for buttons and UI elements.

```javascript
primaryColor: '#e74c3c'
```

#### `maxQuestions`

**Type:** `number` (1-20)  
**Default:** `5`

Number of questions to generate.

```javascript
maxQuestions: 10
```

#### `optionsPerQuestion`

**Type:** `number` (2-6)  
**Default:** `4`

Number of answer options per question.

```javascript
optionsPerQuestion: 5
```

#### `maxContentLength`

**Type:** `number`  
**Default:** `5000`

Maximum characters to extract from page content.

```javascript
maxContentLength: 8000
```

#### `autoInject`

**Type:** `boolean`  
**Default:** `true`

Whether to automatically inject the quiz button.

```javascript
autoInject: false  // Use generateQuiz() manually
```

#### `timeout`

**Type:** `number` (milliseconds)  
**Default:** `10000`

API request timeout duration.

```javascript
timeout: 15000  // 15 seconds
```

#### `debug`

**Type:** `boolean`  
**Default:** `false`

Enable debug logging to console.

```javascript
debug: true
```

## Events & Callbacks

QuizGen doesn't expose events yet, but you can wrap methods:

```javascript
const originalInit = quizGen.init;
quizGen.init = function(...args) {
  console.log('QuizGen initialized!');
  return originalInit.apply(this, args);
};
```

## Styling Guide

### CSS Variables

Override default theme colors:

```css
:root {
  /* Colors */
  --quizgen-primary-color: #007bff;
  --quizgen-primary-hover: #0056b3;
  --quizgen-success-color: #28a745;
  --quizgen-error-color: #dc3545;
  --quizgen-text-color: #333;
  --quizgen-bg-color: #ffffff;
  --quizgen-border-color: #dee2e6;
  --quizgen-backdrop-color: rgba(0, 0, 0, 0.5);
  
  /* Shadows */
  --quizgen-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  --quizgen-shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.2);
}
```

### Class Reference

All classes are prefixed with `quizgen-` to avoid conflicts:

| Class | Description |
|-------|-------------|
| `.quizgen-button` | The floating quiz button |
| `.quizgen-backdrop` | Modal backdrop overlay |
| `.quizgen-modal` | Modal container |
| `.quizgen-modal-header` | Modal header section |
| `.quizgen-modal-body` | Modal content area |
| `.quizgen-modal-footer` | Modal footer with buttons |
| `.quizgen-question` | Individual question container |
| `.quizgen-option` | Answer option element |
| `.quizgen-btn` | Generic button |

### Custom Styling Examples

#### Dark Theme

```css
:root {
  --quizgen-bg-color: #2c3e50;
  --quizgen-text-color: #ecf0f1;
  --quizgen-border-color: #34495e;
  --quizgen-primary-color: #3498db;
}

.quizgen-option {
  background-color: #34495e;
}

.quizgen-option:hover {
  background-color: #415a77;
}
```

#### Rounded Design

```css
.quizgen-button {
  border-radius: 50px;
  padding: 15px 30px;
}

.quizgen-modal {
  border-radius: 25px;
}

.quizgen-option {
  border-radius: 15px;
}
```

## Security

### API Key Protection

**Important:** Your API key will be visible in client-side code. Always restrict it:

1. **Go to Google Cloud Console**
2. **Navigate to Credentials**
3. **Edit your API key**
4. **Add restrictions:**

```
Application restrictions:
☑ HTTP referrers (websites)

Website restrictions:
https://yourdomain.com/*
https://*.yourdomain.com/*

API restrictions:
☑ Restrict key
Select APIs: Generative Language API
```

### Content Security Policy (CSP)

Add these directives to your CSP:

```html
<meta http-equiv="Content-Security-Policy" 
      content="
        default-src 'self';
        script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net;
        connect-src 'self' https://generativelanguage.googleapis.com;
        style-src 'self' 'unsafe-inline';
      ">
```

### Rate Limiting

Gemini API has rate limits. For high-traffic sites, consider:

1. **Client-side throttling**
2. **Server-side proxy** (recommended)
3. **Caching quiz results**

## Advanced Usage

### Custom Content Extraction

Modify what content gets extracted:

```javascript
// Override the extractor
import { extractPageContent } from 'quizgen-sdk/extractor';

const customExtract = () => {
  // Extract only from specific section
  const article = document.querySelector('.main-article');
  return article ? article.textContent : '';
};

// Use custom extraction (requires source modification)
```

### Server-Side Proxy

For better security, proxy API calls through your server:

```javascript
// Backend (Node.js/Express)
app.post('/api/generate-quiz', async (req, res) => {
  const { content } = req.body;
  
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ /* ... */ })
    }
  );
  
  res.json(await response.json());
});

// Frontend (modify QuizGen)
// Point API calls to your endpoint instead
```

### Multiple Instances

Run multiple QuizGen instances with different configs:

```javascript
const blogQuiz = new QuizGenSDK();
blogQuiz.init('KEY', {
  buttonText: 'Blog Quiz',
  buttonPosition: 'bottom-right'
});

const newsQuiz = new QuizGenSDK();
newsQuiz.init('KEY', {
  buttonText: 'News Quiz',
  buttonPosition: 'bottom-left',
  autoInject: false
});
```

### Integration with Frameworks

#### React

```jsx
import { useEffect } from 'react';
import QuizGenSDK from 'quizgen-sdk';

function App() {
  useEffect(() => {
    const quizGen = new QuizGenSDK();
    quizGen.init(process.env.REACT_APP_GEMINI_KEY);
    
    return () => quizGen.destroy();
  }, []);
  
  return <div>Your content</div>;
}
```

#### Vue

```vue
<script setup>
import { onMounted, onUnmounted } from 'vue';
import QuizGenSDK from 'quizgen-sdk';

let quizGen;

onMounted(() => {
  quizGen = new QuizGenSDK();
  quizGen.init(import.meta.env.VITE_GEMINI_KEY);
});

onUnmounted(() => {
  quizGen?.destroy();
});
</script>
```

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Button doesn't appear | Check console for errors, verify API key |
| "No content" error | Ensure page has at least 100 chars of text |
| API key error | Verify key is correct and API is enabled |
| Styles conflict | Check for CSS specificity issues |
| Modal won't close | Check for JavaScript errors in console |

### Debug Mode

Enable debug logging:

```javascript
quizGen.init('KEY', { debug: true });
```

This logs:
- Configuration
- Content extraction
- API requests/responses
- Parsing results
- Errors

## Support

- **Documentation:** https://quizgen.js.org/docs
- **GitHub Issues:** https://github.com/yourusername/quizgen-sdk/issues
- **Email:** support@quizgen.js

---

**Next:** Check out [examples/demo.html](../examples/demo.html) for a working implementation.
