function validateScore(score) {
  if (score === "" || score === null) return false;

  const num = Number(score);
  if (isNaN(num)) return false;
  if (num < 0 || num > 100) return false;

  return true;
}

function calculateScore(midterm, final, assignment) {
  return (midterm * 0.2) + (final * 0.5) + (assignment * 0.3);
}

function getGrade(score) {
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "F";
}

function getStatus(grade) {
  return grade === "F" ? "FAIL" : "PASS";
}

function saveToStorage(data) {
  const oldData = JSON.parse(localStorage.getItem("studentData")) || [];
  oldData.push(data);
  localStorage.setItem("studentData", JSON.stringify(oldData));
}

function loadFromStorage() {
  const data = localStorage.getItem("studentData");
  return data ? JSON.parse(data) : null;
}

function handleCalculate() {
  const name = document.getElementById("student-name").value.trim();
  const subject = document.getElementById("subject-name").value.trim();
  const midterm = document.getElementById("midterm-score").value;
  const final = document.getElementById("final-score").value;
  const assignment = document.getElementById("assignment-score").value;

  if (name === "" || subject === "") {
    alert("Please enter student name and subject");
    return;
  }

  if (
    !validateScore(midterm) ||
    !validateScore(final) ||
    !validateScore(assignment)
  ) {
    alert("All scores must be between 0-100 and be numbers");
    return;
  }

  const totalScore = calculateScore(
    Number(midterm),
    Number(final),
    Number(assignment)
  );

  const grade = getGrade(totalScore);
  const status = getStatus(grade);

  document.getElementById("total-score").textContent = totalScore.toFixed(2);
  document.getElementById("final-grade").textContent = grade;
  document.getElementById("pass-status").textContent = status;

  document.getElementById("result-container").style.display = "block";

  const data = {
    name,
    subject,
    midterm: Number(midterm),
    final: Number(final),
    assignment: Number(assignment),
    score: totalScore,
    grade,
    status
  };

  saveToStorage(data);
}

function handleClear() {
  document.getElementById("student-name").value = "";
  document.getElementById("subject-name").value = "";
  document.getElementById("midterm-score").value = "";
  document.getElementById("final-score").value = "";
  document.getElementById("assignment-score").value = "";

  document.getElementById("result-container").style.display = "none";
}

window.addEventListener("DOMContentLoaded", () => {
  loadFromStorage();
});

document.getElementById("btn-calculate")
  .addEventListener("click", handleCalculate);

document.getElementById("btn-clear")
  .addEventListener("click", handleClear);
