fetch("/api/report")
  .then((res) => res.json())
  .then((data) => populateReport(data))
  .catch((err) => console.error(err));

function populateReport(data) {
  document.getElementById("overallScore").innerText = data.overallScore;

  setSkill("pronunciation", data.scores.pronunciation);
  setSkill("fluency", data.scores.fluency);
  setSkill("vocabulary", data.scores.vocabulary);
  setSkill("grammar", data.scores.grammar);

  document.getElementById("feedbackText").innerText = generateFeedback(
    data.overallScore
  );
}

function setSkill(skill, score) {
  const percent = (score / 9) * 100;
  document.getElementById(skill + "Bar").style.width = percent + "%";
  document.getElementById(skill + "Score").innerText = score + " / 9";
}

function generateFeedback(score) {
  if (score >= 8) return "Excellent performance with strong control.";
  if (score >= 6) return "Good performance with minor inaccuracies.";
  return "Needs improvement.";
}
