const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

const GIRLFRIEND_NAME = "My Love";
const YOUR_NAME = "Your Name";

let answers = [];

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Birthday Surprise</title>
  <style>
    body {
      margin: 0;
      height: 100vh;
      overflow: hidden;
      font-family: "Segoe UI", sans-serif;
      background: linear-gradient(135deg, #ff7eb3, #ff758c, #ffd1dc);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      text-align: center;
    }

    .box {
      width: 90%;
      max-width: 520px;
      padding: 35px;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.18);
      backdrop-filter: blur(12px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.25);
      animation: pop 0.8s ease;
      z-index: 2;
    }

    h1 {
      font-size: 38px;
      margin-bottom: 10px;
    }

    p {
      font-size: 20px;
      line-height: 1.5;
    }

    button {
      border: none;
      padding: 14px 24px;
      margin: 10px;
      border-radius: 30px;
      cursor: pointer;
      font-size: 17px;
      font-weight: bold;
      color: #ff4f87;
      background: white;
      transition: 0.3s;
    }

    button:hover {
      transform: scale(1.08);
      background: #fff0f6;
    }

    .hidden {
      display: none;
    }

    .heart {
      position: fixed;
      top: -20px;
      color: #fff;
      font-size: 24px;
      animation: fall linear infinite;
      z-index: 1;
    }

    .confetti {
      position: fixed;
      width: 10px;
      height: 10px;
      top: -10px;
      animation: confettiFall linear infinite;
      z-index: 1;
    }

    @keyframes pop {
      from {
        transform: scale(0.7);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }

    @keyframes fall {
      to {
        transform: translateY(110vh) rotate(360deg);
        opacity: 0;
      }
    }

    @keyframes confettiFall {
      to {
        transform: translateY(110vh) rotate(720deg);
        opacity: 0;
      }
    }
  </style>
</head>
<body>
  <div class="box" id="startBox">
    <h1>🎁 A Little Surprise</h1>
    <p>Click the button, ${GIRLFRIEND_NAME}. Something special is waiting for you.</p>
    <button onclick="startSurprise()">Open Surprise</button>
  </div>

  <div class="box hidden" id="questionBox">
    <h1>Happy Birthday, ${GIRLFRIEND_NAME} ❤️</h1>
    <p>
      You make my world softer, brighter, and happier every day.
      I am lucky to have you in my life.
    </p>
    <h2>Birthday question for you:</h2>
    <p>Will you let me make this birthday even more special?</p>
    <button onclick="chooseOption('Yes, my love')">Yes, my love</button>
    <button onclick="chooseOption('Only if you hug me first')">Only if you hug me first</button>
  </div>

  <div class="box hidden" id="finalBox">
    <h1>💖 Best Answer Ever</h1>
    <p id="answerText"></p>
    <p>
      Happy Birthday again, ${GIRLFRIEND_NAME}.  
      With all my love,<br>
      <b>${YOUR_NAME}</b>
    </p>
  </div>

  <script>
    function startSurprise() {
      document.getElementById("startBox").classList.add("hidden");
      document.getElementById("questionBox").classList.remove("hidden");
      createHearts();
      createConfetti();
    }

    async function chooseOption(answer) {
      await fetch("/api/answer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ answer })
      });

      document.getElementById("questionBox").classList.add("hidden");
      document.getElementById("finalBox").classList.remove("hidden");
      document.getElementById("answerText").innerText =
        "You selected: " + answer + " ❤️";

      createConfetti();
      createHearts();
    }

    function createHearts() {
      for (let i = 0; i < 35; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = 3 + Math.random() * 4 + "s";
        heart.style.fontSize = 18 + Math.random() * 24 + "px";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
      }
    }

    function createConfetti() {
      const colors = ["#fff", "#ffd700", "#ff4f87", "#7afcff", "#b8ff7a"];

      for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 6000);
      }
    }
  </script>
</body>
</html>
  `);
});

app.post("/api/answer", (req, res) => {
  const { answer } = req.body;

  answers.push({
    answer,
    time: new Date().toISOString()
  });

  console.log("Girlfriend selected:", answer);

  res.json({
    success: true,
    message: "Answer saved",
    answer
  });
});

app.get("/api/answers", (req, res) => {
  res.json(answers);
});

app.listen(PORT, () => {
  console.log("Birthday surprise running at http://localhost:" + PORT);
});