Alright, cutting out the middleman—smart move. No backend, no extra hosting, no “oops my server bill exploded.” You want a **pure frontend SDK** that calls the **Gemini API directly** from the client and handles everything locally.

Here’s the updated PRD reflecting that architecture shift.

---

## **Product Requirements Document (PRD)**

### **Product Name:** QuizGen.js

**Version:** 1.1 (Frontend-only Revision)
**Author:** Syed M Saleh
**Date:** October 2025

---

## **1. Overview**

**Purpose:**
QuizGen.js is a lightweight JavaScript module embeddable via a CDN link. It automatically adds a **“Create Quiz”** button to any webpage. When clicked, it analyzes the visible text content, calls the **Gemini AI API** directly from the client side, generates multiple-choice questions, and displays them in a sleek modal quiz interface.

No backend server. No database. Everything happens securely in the user’s browser.

---

## **2. Objectives & Goals**

* **Primary Objective:**
  Allow developers to instantly embed an AI-powered quiz generator into their website using a single script tag, without deploying or maintaining a backend.

* **Secondary Goals:**

  * Eliminate infrastructure complexity.
  * Provide a secure and flexible client-side integration with Gemini API.
  * Keep the SDK light, fast, and easy to integrate.
  * Ensure API key management remains under developer control.

---

## **3. Key Features**

| Feature                       | Description                                                                       | Priority |
| ----------------------------- | --------------------------------------------------------------------------------- | -------- |
| **Auto Inject Button**        | Automatically adds a “Create Quiz” button to the page.                            | High     |
| **DOM Text Extraction**       | Extracts readable text content from the webpage, capped to 5,000 characters.      | High     |
| **Gemini API Integration**    | Calls Gemini API directly from the browser to generate quiz questions.            | High     |
| **Modal Quiz UI**             | Displays the generated quiz in a modal with radio options.                        | High     |
| **Client-side Parsing**       | Parses AI output (JSON or structured text) locally into usable question objects.  | High     |
| **Customizable UI**           | Button and modal appearance can be customized via configuration or CSS overrides. | Medium   |
| **Error Handling**            | Gracefully handles API rate limits, invalid keys, or empty content.               | High     |
| **CDN Distribution**          | Hosted on jsDelivr or UNPKG for global availability.                              | High     |
| **Result Feedback (Phase 2)** | After submission, show score and correct answers.                                 | Low      |

---

## **4. Target Users**

| User Type                | Description                                            | Primary Needs                      |
| ------------------------ | ------------------------------------------------------ | ---------------------------------- |
| **Frontend Developers**  | Want quick AI quiz generation embedded in their sites. | Simple integration, minimal setup. |
| **Educators & Bloggers** | Use it for learning material or content engagement.    | One-line setup via `<script>` tag. |
| **EdTech Products**      | Add AI quiz capabilities without backend costs.        | Scalable, customizable SDK.        |

---

## **5. User Experience Flow**

1. **Integration**

   * Developer includes the script via CDN:

     ```html
     <script src="https://cdn.quizgen.io/quizgen.min.js" data-api-key="YOUR_GEMINI_KEY"></script>
     ```

     or

     ```html
     <script src="https://cdn.quizgen.io/quizgen.min.js"></script>
     <script>QuizGen.init("YOUR_GEMINI_KEY");</script>
     ```

2. **Button Injection**

   * The module injects a floating “Create Quiz” button into the webpage layout.

3. **Content Capture**

   * When clicked, QuizGen extracts text from the DOM (visible content only).

4. **AI Request**

   * Sends the text directly to Gemini API:

     * **Model:** `gemini-1.5-flash` (or equivalent)
     * **Prompt:** “Generate a multiple-choice quiz based on this content...”
     * **Max tokens:** ~1024

5. **Local Parsing**

   * The response is parsed into a structured JSON object:

     ```json
     {
       "questions": [
         {
           "question": "What is JavaScript?",
           "options": ["A markup language", "A programming language", "A framework", "A browser"],
           "correct": "A programming language"
         }
       ]
     }
     ```

6. **Modal Display**

   * The quiz is shown as a modal overlay with simple UI controls.

7. **Result Display (Optional)**

   * User can check answers and view score locally.

---

## **6. Technical Requirements**

### **6.1 Frontend (QuizGen.js)**

* **Language:** JavaScript (ES6+)
* **Framework:** None (vanilla JS)
* **Build Tools:** Rollup or Vite
* **Output Formats:** ESM and UMD
* **Hosting:** CDN (jsDelivr / UNPKG)
* **File Size Goal:** ≤ 50KB minified

**Responsibilities:**

* Inject and style UI elements.
* Extract text content from the DOM.
* Make authenticated requests to Gemini API using fetch.
* Parse Gemini responses into structured quiz objects.
* Render the modal UI and handle user interaction.

---

### **6.2 Gemini API Integration**

**API Endpoint:**
`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`

**Request Structure:**

```js
const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: `Generate 5 multiple-choice questions with 4 options each from this text. Return in JSON format. Text: ${text}` }
          ]
        }
      ]
    })
  }
);
```

**Response Parsing:**

* Extract text from `response.candidates[0].content.parts[0].text`
* Parse JSON safely (use try-catch for malformed output)
* Store in `quizData` object

---

### **6.3 API Key Handling**

* Developer provides their own Gemini API key.
* Key can be:

  * Passed via `QuizGen.init("API_KEY")`
  * Defined as `<script data-api-key="API_KEY">` attribute.
* Key is **never stored or transmitted anywhere except Gemini API**.

---

## **7. UI/UX Specifications**

| Component         | Description                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| **Button**        | Fixed at bottom-right corner; blue background (`#007bff`); white text; rounded corners; hover effect. |
| **Modal**         | Semi-transparent backdrop with centered quiz box. Rounded corners, drop shadow, responsive layout.    |
| **Quiz Layout**   | Question text followed by 4 radio options. Submit button triggers result check.                       |
| **Accessibility** | Keyboard-navigable; focus trap inside modal.                                                          |
| **Customization** | Developers can override styles via CSS variables (e.g., `--quizgen-primary-color`).                   |

---

## **8. Security & Privacy**

* No server intermediaries; requests go directly to Gemini.
* API keys remain private to the developer (browser-side).
* Requests use HTTPS.
* Limit extracted content length to minimize data exposure.
* No analytics, tracking, or storage of user data.

*(Developers are responsible for client-side key management and CORS allowances in their deployment setup.)*

---

## **9. Future Enhancements**

| Feature               | Description                                                |
| --------------------- | ---------------------------------------------------------- |
| **Key Proxy Support** | Optional serverless key proxy to hide Gemini keys.         |
| **Quiz Templates**    | Allow developer to control number/difficulty of questions. |
| **Language Options**  | Generate quizzes in user’s preferred language.             |
| **Results Export**    | Download quiz as JSON or HTML.                             |
| **Theme API**         | Custom CSS theme injection.                                |

---

## **10. Success Metrics**

| Metric           | Target      |
| ---------------- | ----------- |
| Integration time | < 2 minutes |
| API call latency | < 4 seconds |
| Quiz relevance   | ≥ 85%       |
| Script size      | ≤ 50KB      |
| Error rate       | < 2%        |

---

## **11. Dependencies**

* Gemini API access (developer-provided key)
* CDN (jsDelivr / UNPKG)
* Browser with Fetch and ES6 support

---

## **12. Milestones**

| Phase       | Deliverable                                    | Duration |
| ----------- | ---------------------------------------------- | -------- |
| **Phase 1** | Core script (button + modal + fetch to Gemini) | 1 week   |
| **Phase 2** | Response parser + error handling               | 3 days   |
| **Phase 3** | Styling, customization options                 | 4 days   |
| **Phase 4** | Minify, bundle, publish to CDN                 | 2 days   |
| **Phase 5** | Demo & documentation site                      | 3 days   |

---

## **13. Risks & Mitigation**

| Risk                  | Mitigation                                              |
| --------------------- | ------------------------------------------------------- |
| Exposed API key       | Warn users to use restricted Gemini API keys or proxy.  |
| Malformed AI response | Use JSON schema validation and fallback UI.             |
| Large page content    | Trim input to max tokens or use summarization prompt.   |
| UI conflicts          | Prefix CSS classes with `quizgen-` to avoid collisions. |

---

## **14. Deliverables**

* `/dist/quizgen.min.js` – CDN-ready module
* `/examples/demo.html` – example integration page
* `/docs/integration.md` – setup and usage guide
* `/README.md` – developer documentation

---

Would you like me to include the **Gemini prompt design and response parsing strategy** section next? That’s the heart of how the AI returns clean quiz JSON instead of a blob of text.
