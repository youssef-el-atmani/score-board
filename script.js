const homeScoreElem = document.querySelector(".home .score");
const guestScoreElem = document.querySelector(".guest .score");

// Home points
const homePlusOnePointBtn = document.querySelector(".home .plus-one");
homePlusOnePointBtn.addEventListener("click", () => {
  updateHomeScore(1);
});

const homePlusTwoPointsBtn = document.querySelector(".home .plus-two");
homePlusTwoPointsBtn.addEventListener("click", () => {
  updateHomeScore(2);
});

const homePlusThreePointsBtn = document.querySelector(".home .plus-three");
homePlusThreePointsBtn.addEventListener("click", () => {
  updateHomeScore(3);
});

// Guest points
const guestPlusOnePointBtn = document.querySelector(".guest .plus-one");
guestPlusOnePointBtn.addEventListener("click", () => {
  updateGuestScore(1);
});

const guestPlusTwoPointsBtn = document.querySelector(".guest .plus-two");
guestPlusTwoPointsBtn.addEventListener("click", () => {
  updateGuestScore(2);
});

const guestPlusThreePointsBtn = document.querySelector(".guest .plus-three");
guestPlusThreePointsBtn.addEventListener("click", () => {
  updateGuestScore(3);
});

let homeScore = 0;
let guestScore = 0;

function updateHomeScore(point) {
  homeScore += point;
  homeScoreElem.textContent = homeScore;
}

function updateGuestScore(point) {
  guestScore += point;
  guestScoreElem.textContent = guestScore;
}

// RESET btn
const resetBtn = document.querySelector(".reset-btn");
resetBtn.addEventListener("click", () => {
  homeScore = 0;
  homeScoreElem.textContent = 0;

  guestScore = 0;
  guestScoreElem.textContent = 0;
});
