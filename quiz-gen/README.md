# QuizGen.js 🧠

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**QuizGen.js** is a lightweight JavaScript SDK that adds AI-powered quiz generation to any webpage with a single line of code. Powered by Google's Gemini API, it analyzes your page content and creates interactive multiple-choice quizzes instantly.

## ✨ Features

- 🚀 **Zero Backend Required** - Pure client-side implementation
- 🤖 **AI-Powered** - Uses Google Gemini API for intelligent question generation
- 📦 **Tiny Bundle Size** - Less than 50KB minified
- 🎨 **Customizable UI** - Easy theming with CSS variables
- ♿ **Accessible** - Keyboard navigation and ARIA labels built-in
- 📱 **Responsive** - Works seamlessly on all devices
- 🔒 **Secure** - Direct API calls, no intermediary servers

## 🎯 Quick Start

### CDN Installation (Recommended)

Add this single line to your HTML:

```html
<script src="https://cdn.jsdelivr.net/npm/quizgen-sdk@latest/dist/quizgen.min.js" 
        data-api-key="YOUR_GEMINI_API_KEY"></script>
```

That's it! A "Create Quiz" button will automatically appear on your page.

### NPM Installation

```bash
npm install quizgen-sdk
```

```javascript
import QuizGenSDK from 'quizgen-sdk';

const quizGen = new QuizGenSDK();
quizGen.init('YOUR_GEMINI_API_KEY');
```

## 🔑 Getting Your API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your key and use it in QuizGen

**Note:** The Gemini API has a generous free tier suitable for most use cases.

## 📖 Usage Examples

### Basic Usage (Auto-inject Button)

```html
<script src="https://cdn.jsdelivr.net/npm/quizgen-sdk@latest/dist/quizgen.min.js" 
        data-api-key="YOUR_API_KEY"></script>
```

### Custom Configuration

```html
<script src="https://cdn.jsdelivr.net/npm/quizgen-sdk@latest/dist/quizgen.min.js"></script>
<script>
  const quizGen = new QuizGenSDK();
  quizGen.init('YOUR_API_KEY', {
    buttonText: '📝 Generate Quiz',
    buttonPosition: 'bottom-left',
    primaryColor: '#ff6b6b',
    maxQuestions: 10,
    autoInject: true
  });
</script>
```

### Programmatic Generation

```javascript
const quizGen = new QuizGenSDK();
quizGen.init('YOUR_API_KEY', {
  autoInject: false // Don't show button
});

// Generate quiz programmatically
document.getElementById('myButton').addEventListener('click', () => {
  quizGen.generateQuiz();
});
```

## ⚙️ Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `apiKey` | string | **required** | Your Gemini API key |
| `buttonText` | string | `'Create Quiz'` | Text displayed on the button |
| `buttonPosition` | string | `'bottom-right'` | Button position: `bottom-right`, `bottom-left`, `top-right`, `top-left` |
| `primaryColor` | string | `'#007bff'` | Primary theme color |
| `maxQuestions` | number | `5` | Number of questions to generate (1-20) |
| `optionsPerQuestion` | number | `4` | Options per question (2-6) |
| `maxContentLength` | number | `5000` | Max characters to extract from page |
| `autoInject` | boolean | `true` | Automatically inject button |
| `timeout` | number | `10000` | API request timeout in milliseconds |
| `debug` | boolean | `false` | Enable debug logging |

## 🎨 Customization

### Using Data Attributes

```html
<script src="https://cdn.jsdelivr.net/npm/quizgen-sdk@latest/dist/quizgen.min.js" 
        data-api-key="YOUR_API_KEY"
        data-button-text="Take Quiz"
        data-button-position="top-right"
        data-primary-color="#9b59b6"
        data-max-questions="7"></script>
```

### Using CSS Variables

Override the default theme by defining CSS custom properties:

```css
:root {
  --quizgen-primary-color: #e74c3c;
  --quizgen-primary-hover: #c0392b;
  --quizgen-success-color: #2ecc71;
  --quizgen-error-color: #e67e22;
  --quizgen-bg-color: #ecf0f1;
  --quizgen-text-color: #2c3e50;
}
```

### Custom Styles

All QuizGen elements use the `quizgen-` prefix to avoid conflicts:

```css
/* Customize button */
.quizgen-button {
  font-family: 'Comic Sans MS', cursive;
  border-radius: 50px;
}

/* Customize modal */
.quizgen-modal {
  border: 3px solid gold;
}
```

## 🔒 Security Best Practices

Since the API key is exposed in the client-side code, follow these security guidelines:

### 1. Restrict Your API Key

In Google Cloud Console, restrict your Gemini API key to:
- **HTTP referrers** - Only allow specific domains
- **API restrictions** - Only enable Gemini API

```
Allowed referrers:
https://yourdomain.com/*
https://*.yourdomain.com/*
```

### 2. Use Environment Variables (for build tools)

```javascript
// vite.config.js
export default {
  define: {
    'import.meta.env.VITE_GEMINI_KEY': JSON.stringify(process.env.VITE_GEMINI_KEY)
  }
}
```

```javascript
// Your code
quizGen.init(import.meta.env.VITE_GEMINI_KEY);
```

### 3. Consider a Serverless Proxy (Optional)

For additional security, create a simple serverless function:

```javascript
// Netlify/Vercel Function
export async function handler(event) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/...`,
    {
      headers: { 'Authorization': `Bearer ${process.env.GEMINI_KEY}` }
    }
  );
  return { statusCode: 200, body: await response.text() };
}
```

## 📊 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

Requires modern JavaScript features: ES6+, Fetch API, Promises.

## 🐛 Troubleshooting

### Quiz button doesn't appear
- Check browser console for errors
- Verify your API key is correct
- Ensure script loads after DOM is ready

### "Invalid API Key" error
- Verify your key at Google AI Studio
- Check API restrictions in Google Cloud Console
- Ensure Gemini API is enabled

### "No content found" error
- Page must have readable text content
- Minimum 100 characters required
- Check that content isn't hidden or in iframes

### Questions not relevant to content
- Ensure main content is in semantic HTML (`<main>`, `<article>`)
- Avoid pages with mostly navigation/ads
- Increase `maxContentLength` if content is extensive

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Powered by [Google Gemini API](https://ai.google.dev/)
- Inspired by the need for quick, engaging educational content
- Built with ❤️ for developers and educators

## 📞 Support

- 📧 Email: support@quizgen.js
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/quizgen-sdk/issues)
- 📖 Documentation: [Full Docs](https://quizgen.js.org/docs)

---

Made with 🧠 by [Syed M Saleh](https://github.com/yourusername)
