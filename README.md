# Student Speaking Assessment Report

This project is a simple functional prototype of a **Student Speaking Assessment Report Page**, similar to platforms like SpeechAce or IELTS score reports.

The goal of this assignment is to demonstrate:

- Frontend UI skills
- Basic backend data handling
- Logical feedback generation
- Clean and readable code structure

---

## Features Implemented

### 1. Summary of Scores

- Overall speaking score (out of 9)
- Skill-wise scores:
  - Pronunciation
  - Fluency
  - Vocabulary
  - Grammar
- Visual representation using progress bars

### 2. Descriptive Feedback

- Feedback is generated dynamically based on the overall score:
  - **Score ≥ 8** → Excellent performance with strong control
  - **Score 6–7** → Good performance with minor inaccuracies
  - **Score < 6** → Needs improvement
- Feedback updates automatically when score values change

---

## Tech Stack

### Frontend

- HTML
- CSS
- Vanilla JavaScript

### Backend

- Node.js
- Express.js
- In-memory JSON object as data source

---

## Project Structure

speaking-assessment-report/
│
├── backend/
│ ├── server.js
│
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
│
└── README.md

---

### Start Backend Server

```bash
cd backend
npm install
node server.js

The API will be available at:

http://localhost:3000/api/report
```
