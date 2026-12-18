# Mindora – AI Writing Coach

Mindora is an AI-powered writing coach designed to help students improve their writing skills through personalised feedback and guidance. Instead of rewriting or generating essays for students, Mindora evaluates their work and helps them identify areas for improvement.

The goal of Mindora is to encourage independent thinking, strengthen writing skills, and make AI a learning partner rather than a replacement for the student's own work.

## Features

- **AI-Powered Writing Evaluation:** Analyses student writing and provides structured feedback.
- **Thesis Evaluation:** Evaluates how clearly the main argument or claim is presented.
- **Evidence Evaluation:** Assesses the use and quality of supporting evidence.
- **Structure Evaluation:** Identifies issues with paragraph organisation and overall flow.
- **Analysis Evaluation:** Examines how effectively evidence is explained and connected to the main argument.
- **Personalised Feedback:** Provides scores, strengths, observations, and improvement suggestions.
- **Adjustable Hint Levels:** Allows students to choose how much guidance they receive.
- **Learning-Focused Approach:** Encourages students to improve their own writing rather than providing rewritten essays.

## How It Works

1. The student opens Mindora.
2. The student enters or pastes their essay.
3. The student optionally provides assignment information.
4. The student selects a hint level.
5. Mindora sends the submitted writing to its backend API.
6. The backend processes the request using the Groq API.
7. The AI evaluates the writing against four assessment criteria.
8. Mindora displays the feedback and improvement guidance.

## Assessment Criteria

| Criterion | Description |
|---|---|
| Thesis | Evaluates the clarity of the main argument or claim. |
| Evidence | Assesses the quality and relevance of supporting evidence. |
| Structure | Examines paragraph organisation and logical flow. |
| Analysis | Evaluates explanations and connections between evidence and claims. |

## Hint Levels

Mindora provides three levels of guidance:

- **Level 1:** Provides guiding questions to encourage independent thinking.
- **Level 2:** Provides guiding questions and identifies where students should focus in their writing.
- **Level 3:** Provides additional structural guidance using examples unrelated to the student's topic.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- JavaScript

**Artificial Intelligence**
- Groq API
- OpenAI-compatible Chat Completions API
- GPT-OSS-20B model

**Deployment**
- Vercel
- GitHub

## Project Structure

```text
Mindora/
│
├── api/
│   ├── Coach.js
│   └── index.js
│
├── Backend/
│   └── Coach.js
│
├── public/
│   ├── index.html
│   ├── app.html
│   ├── about.html
│   ├── login.html
│   ├── signup.html
│   ├── Home.css
│   ├── Script.js
│   ├── main.js
│   └── style.css
│
├── server.js
├── package.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Althafnash/Mindora.git
```

### 2. Navigate to the Project Directory

```bash
cd Mindora
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory and add your Groq API key:

```env
GROQAPI=your_groq_api_key
```

Do not upload your `.env` file or expose your API key publicly.

### 5. Start the Application

```bash
npm start
```

The application will run locally at:

```text
http://localhost:3000
```

## API Information

Mindora uses a backend API endpoint to process writing evaluations.

**Endpoint:**

```text
POST /api/Coach
```

**Request Body:**

```json
{
  "draft": "Your essay text goes here.",
  "hintLevel": 1,
  "assignment": "Your assignment instructions."
}
```

**Response:**

The API returns structured JSON containing:

- Assessment criteria
- Scores
- Verdicts
- Identified strengths
- Supporting quotations from the submitted draft
- Guiding questions
- Recommended next steps
- Improvement priorities

## Important Notes

- A minimum of 30 words is required for an essay.
- The maximum supported essay length is 2,000 words.
- The hint level must be 1, 2, or 3.
- A valid Groq API key is required for AI evaluation.
- API credentials must be stored in environment variables.

## Project Objective

Mindora aims to promote responsible AI use in education by helping students understand their writing weaknesses and develop their own writing abilities.

Rather than completing assignments for students, Mindora encourages reflection, independent learning, and continuous improvement.

## Deployment

The application is deployed using Vercel.

**Live Application:** https://mindora-lime-alpha.vercel.app/

##