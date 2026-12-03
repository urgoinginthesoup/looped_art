
function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  noCursor();
}

function draw() {

  if (random(100) < 3) {
    background(255, 255, 0);
  }
  else {
    background(0, 35);
  }

  for (let i = 0; i < 100; i++) {

    let x = random(width);
    let y = random(height);
    let s = random(20, 100);

    let colours = [
      "#ff00ff",
      "#ffff00",
      "#00ffff",
      "#39ff14",
      "#ff6600"
    ];

    push();
    translate(x, y);
    rotate(random(TWO_PI));

    fill(random(colours));
    noStroke();

    quad(
      x, y - s,
      x + s, y,
      x, y + s,
      x - s, y
    );

    noFill();
    stroke(random(colours));
    strokeWeight(5);
    ellipse(x, y, s, s);

    noStroke();
  }
}
