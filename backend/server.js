const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// In-memory data
const reportData = {
  studentName: "John Doe",
  testName: "Speaking Assessment",
  overallScore: 7,
  scores: {
    pronunciation: 7.5,
    fluency: 7,
    vocabulary: 6.5,
    grammar: 7,
  },
};

// API endpoint
app.get("/api/report", (req, res) => {
  res.json(reportData);
});

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
