// Ceramic Glaze Matching Game
// by ChatGPT (GPT-5)

// ---------------- VARIABLES ----------------
let targetColor;
let glazeOptions = [];
let numOptions = 4;
let score = 0;
let round = 0;
let potX, potY;

// ---------------- SETUP ----------------
function setup() {
  createCanvas(800, 600);
  potX = width / 2;
  potY = 250;
  newRound();
}

// ---------------- DRAW ----------------
function draw() {
  background(220, 200, 170); // clay background

  // Title
  textAlign(CENTER);
  textSize(28);
  fill(60, 40, 20);
  text(" Match the Glaze!", width / 2, 50);

  // Draw the pot
  drawPot(potX, potY, 150, targetColor);

  // Draw glaze options
  textSize(20);
  text("Choose the correct glaze:", width / 2, 430);

  for (let i = 0; i < glazeOptions.length; i++) {
    let option = glazeOptions[i];
    fill(option);
    stroke(60);
    ellipse(200 + i * 150, 480, 80);
  }

  // Display score
  fill(0);
  noStroke();
  textSize(22);
  text(`Score: ${score}`, 80, 40);
}

// ---------------- DRAW POT FUNCTION ----------------
function drawPot(x, y, s, c) {
  push();
  translate(x, y);

  // Pot base
  noStroke();
  fill(c);
  ellipse(0, 0, s, s * 0.7);

  // Pot top rim
  fill(100, 70, 40);
  rectMode(CENTER);
  rect(0, -s * 0.35, s * 0.8, s * 0.15, 10);

  // Label
  fill(0);
  textSize(18);
  textAlign(CENTER);
  text("Pot", 0, s * 0.5 + 20);
  pop();
}

// ---------------- MOUSE PRESSED ----------------
function mousePressed() {
  // Check if player clicked a glaze
  for (let i = 0; i < glazeOptions.length; i++) {
    let x = 200 + i * 150;
    let y = 480;
    let d = dist(mouseX, mouseY, x, y);
    if (d < 40) {
      // Check if color matches
      if (glazeOptions[i].toString() === targetColor.toString()) {
        score++;
      }
      newRound();
    }
  }
}

// ---------------- NEW ROUND ----------------
function newRound() {
  round++;
  // Choose a new target color
  targetColor = color(random(100, 255), random(100, 255), random(100, 255));

  // Generate glaze options (include the correct one)
  glazeOptions = [];
  let correctIndex = floor(random(numOptions));
  for (let i = 0; i < numOptions; i++) {
    if (i === correctIndex) {
      glazeOptions.push(targetColor);
    } else {
      // Generate random “similar” colors
      glazeOptions.push(color(
        red(targetColor) + random(-40, 40),
        green(targetColor) + random(-40, 40),
        blue(targetColor) + random(-40, 40)
      ));
    }
  }
}
