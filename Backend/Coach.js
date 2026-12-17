// "School is a big part of teenagers' lives. Many people have opinions about school start times. Some schools start early and some start late. This essay will talk about start times.Teenagers are often tired in the morning. A study found that teens need a lot of sleep. Many teens do not get enough sleep. Also, some students ride the bus for a long time.Some people say later start times are bad because of sports and jobs. Sports practices might end late. Also parents have to go to work. These are things to think about. In conclusion, start times are important. Schools should think about them. There are good points on both sides."

// API credentials are read from environment variables to keep them out of source code.
const MODEL = "openai/gpt-oss-20b";

const Rubric = [
    {
        id: "thesis",
        name: "thesis",
        levels: {
            1: "No identifiable claim",
            2: "Claim is present but it is vague or only descriptive",
            3: "No identifiable claim"
        }
    },
    {
        id:"Evidence",
        name:"Evidence",
        levels: {
            1:"Lacks Evidence",
            2:"Have some support but looks so generic",
            3:"Evidence with supported claims"
        }
    },
    {
        id:"structure",
        Name:"structure",
        levels:{
            1:"Order is hard to follow",
            2:"some support but it is general",
            3:"Each paragraph has one purpose and it flows it"
        }
    },
    {   id: "analysis", 
        name: "Analysis", 
        levels: { 
            1: "Evidence is listed without explanation.", 
            2: "Some explanation of why evidence matters.", 
            3: "Consistently explains how evidence proves the claim." 
        } 
    },
]
const SYSTEM = `You are a writting coach. You help students improve their own writting
RULES
- Never write, rewrite, rephrase, or complete the student's sentences.
- Never give example sentences about the student's topic.
- Give observations, questions, and instructions only.
- Every criterion must cite one verbatim quote (max 25 words) copied exactly from the draft.
- Score strictly using the level descriptors in the rubric.
- Name one real strength per criterion.
HINT LEVEL 1 = a guiding question only.
HINT LEVEL 2 = question plus where in the draft to look.
HINT LEVEL 3 = also a structural example on an UNRELATED topic.
Return ONLY JSON: {"criteria":[{"id":"","score":1,"verdict":"","strength":"","quote":"","question":"","nextStep":""}],"priorities":["","",""]}
Keep every field under 220 characters.
`;

async function RunCoach({ draft = "", hintLevel = 1, assignment = "" } = {}) {
    const apiKey = process.env.GROQAPI;
    if (!apiKey) throw new Error("Set the GROQAPI environment variable.");

    const words = draft.trim().split(/\s+/).length;
    if (words < 30) throw new Error("The draft must contain at least 30 words.");
    if (words > 2000) throw new Error("The draft must contain no more than 2000 words.");
    if (![1, 2, 3].includes(hintLevel)) throw new Error("Hint level must be 1, 2, or 3.");

    const user = `RUBRIC:\n${JSON.stringify(Rubric)}\nHINT LEVEL: ${hintLevel}\nASSIGNMENT: ${assignment.slice(0, 500) || "(none)"}\n\nDRAFT:\n${draft}`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQAPI}`
        },
        body: JSON.stringify({
            model: MODEL,
            response_format: { type: "json_object" },
            max_completion_tokens: 4000,
            messages: [
                { role: "system", content: SYSTEM },
                { role: "user", content: user }
            ]
        })
    })
    // Convert HTTP response into JSON
    const data = await response.json();
    console.log("Groq API Status:", response.status);
    console.log("Groq API Response:", data);

    // Check for API errors
    if (!response.ok) {
        throw new Error(data.error?.message || "API request failed");
    }

    // Extract AI response
    const result = JSON.parse(data.choices[0].message.content);

    if (!result.criteria || result.criteria.length !== 4) {
        throw new Error("AI returned an invalid number of criteria.");
    }

    return result;
};

module.exports = RunCoach;