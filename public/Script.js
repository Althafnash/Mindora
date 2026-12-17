const Button = document.getElementById("submit");
const DraftInput = document.getElementById("Draft");
const feedBack = document.getElementsByClassName("feedback");

const id = document.getElementsByClassName("id");
const Quote = document.getElementsByClassName("Quote");
const Strenght = document.getElementsByClassName("Strenght");
const Score = document.getElementsByClassName("Score");
const Verdit = document.getElementsByClassName("Verdit");
const nextStep = document.getElementsByClassName("nextStep");
const Question = document.getElementsByClassName("Question");

const id2 = document.getElementsByClassName("id2");
const Quote2 = document.getElementsByClassName("Quote2");
const Strenght2 = document.getElementsByClassName("Strenght2");
const Score2 = document.getElementsByClassName("Score2");
const Verdit2 = document.getElementsByClassName("Verdit2");
const nextStep2 = document.getElementsByClassName("nextStep2");
const Question2 = document.getElementsByClassName("Question2");

const id3 = document.getElementsByClassName("id3");
const Quote3 = document.getElementsByClassName("Quote3");
const Strenght3 = document.getElementsByClassName("Strenght3");
const Score3 = document.getElementsByClassName("Score3");
const Verdit3 = document.getElementsByClassName("Verdit3");
const nextStep3 = document.getElementsByClassName("nextStep3");
const Question3 = document.getElementsByClassName("Question3");

const id4 = document.getElementsByClassName("id4");
const Quote4 = document.getElementsByClassName("Quote4");
const Strenght4 = document.getElementsByClassName("Strenght4");
const Score4 = document.getElementsByClassName("Score4");
const Verdit4 = document.getElementsByClassName("Verdit4");
const nextStep4 = document.getElementsByClassName("nextStep4");
const Question4 = document.getElementsByClassName("Question4");


Button.addEventListener("click",() => {
    const Draft = DraftInput.value.trim();

    if (!Draft) {
        feedBack[0].textContent = "Please enter your Essay";
        console.log("Please enter your Essay");
        return;
    }

    feedBack[0].textContent = "AI coach is analyzing your Essay";
    console.log("AI coach is analyzing your Essay");

    Button.disabled = true;
    RunCoach(Draft);
});


async function RunCoach(Draft) {
    try {
        const response = await fetch("/api/coach", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                draft: Draft,
                hintLevel: 1,
                assignment: ""
            })
        });

        const result = await response.json();
        console.log(result);

        if (!response.ok) {
            console.log("Request failed");
            throw new Error(result.error || "Request failed");
        }

        if (!result.criteria || result.criteria.length < 4) {
            throw new Error("The AI did not return all four criteria.");
        }

        console.log("FIRST CRITERION:", result.criteria[0]);
        console.log("ID ELEMENT:", id[0]);
        console.log("QUESTION ELEMENT:", Question[0]);
        console.log("QUOTE ELEMENT:", Quote[0]);

        id[0].textContent = result.criteria[0].id;
        Question[0].textContent = result.criteria[0].question;
        Quote[0].textContent = result.criteria[0].quote;

        console.log("HTML ELEMENTS UPDATED");

        // id[0].textContent = `${result.criteria[0].id}`;
        id[0].textContent = "TEST SUCCESSFUL";
        Question[0].textContent = `Question: ${result.criteria[0].question || ""}`;
        Strenght[0].textContent = `Strength: ${result.criteria[0].strength || ""}`;
        Quote[0].textContent = `Quote: ${result.criteria[0].quote || ""}`;
        Score[0].textContent = `Score: ${result.criteria[0].score}`;
        Verdit[0].textContent = `Verdict: ${result.criteria[0].verdict}`;
        nextStep[0].textContent = `Next Step: ${result.criteria[0].nextStep || ""}`;

        id2[0].textContent = `${result.criteria[1].id}`;
        Question2[0].textContent = `Question: ${result.criteria[1].question || ""}`;
        Strenght2[0].textContent = `Strength: ${result.criteria[1].strength || ""}`;
        Quote2[0].textContent = `Quote: ${result.criteria[1].quote || ""}`;
        Score2[0].textContent = `Score: ${result.criteria[1].score}`;
        Verdit2[0].textContent = `Verdict: ${result.criteria[1].verdict}`;
        nextStep2[0].textContent = `Next Step: ${result.criteria[1].nextStep || ""}`;

        id3[0].textContent = `${result.criteria[2].id}`;
        Question3[0].textContent = `Question: ${result.criteria[2].question || ""}`;
        Strenght3[0].textContent = `Strength: ${result.criteria[2].strength || ""}`;
        Quote3[0].textContent = `Quote: ${result.criteria[2].quote || ""}`;
        Score3[0].textContent = `Score: ${result.criteria[2].score}`;
        Verdit3[0].textContent = `Verdict: ${result.criteria[2].verdict}`;
        nextStep3[0].textContent = `Next Step: ${result.criteria[2].nextStep || ""}`;

        id4[0].textContent = `${result.criteria[3].id}`;
        Question4[0].textContent = `Question: ${result.criteria[3].question || ""}`;
        Strenght4[0].textContent = `Strength: ${result.criteria[3].strength || ""}`;
        Quote4[0].textContent = `Quote: ${result.criteria[3].quote || ""}`;
        Score4[0].textContent = `Score: ${result.criteria[3].score}`;
        Verdit4[0].textContent = `Verdict: ${result.criteria[3].verdict}`;
        nextStep4[0].textContent = `Next Step: ${result.criteria[3].nextStep || ""}`;

        feedBack[0].textContent = "Your essay has been evaluated successfully!";
        console.log("RESULT DISPLAY:", document.querySelector(".result").getBoundingClientRect());
console.log("RESULT VISIBILITY:", getComputedStyle(document.querySelector(".result")).display);
    } catch (error) {
        console.error("Error:", error.message);
        feedBack[0].textContent = "Something went wrong: " + error.message;

    } finally {
        Button.disabled = false;
    }
}