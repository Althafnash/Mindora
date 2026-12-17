const topic = document.getElementById("topic");
const result = document.getElementById("result");
const go = document.getElementById("go");

if (go && topic && result) {
  const explain = document.getElementById("explain");
  const quiz = document.getElementById("quiz");
  const plan = document.getElementById("plan");

  go.addEventListener("click", () => {
    const value = topic.value.trim() || "your topic";
    explain.textContent =
      value + " is easier when you break it into the main idea, one example, and the part that usually confuses people. Start with the main idea in one sentence, then check it against an example from your notes.";
    quiz.innerHTML =
      "<li>In one sentence, what is " + escapeHtml(value) + "?</li>" +
      "<li>Can you give one example?</li>" +
      "<li>What part of it is still unclear?</li>";
    plan.innerHTML =
      "<li>5 minutes: read the explanation and underline the main idea.</li>" +
      "<li>10 minutes: answer the three questions without looking back.</li>" +
      "<li>10 minutes: rewrite the unclear part in your own words.</li>";
    result.classList.add("show");
  });
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function wireForm(id, successText) {
  const form = document.getElementById(id);
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.getElementById("form-note");
    if (note) note.textContent = successText;
  });
}

wireForm("login-form", "Looks good. This demo login doesn't save an account yet.");
wireForm("signup-form", "Account form works. This demo doesn't save accounts yet.");