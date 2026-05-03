import { removeColorClasses, hexToString } from "./colorMap.js";

let currentDeck = null;
let currentIndex = 0;
let showingQuestion = true;
let elementsInitialized = false;

const carouselTitleEl = document.querySelector(".carousel__title");
const carouselCardTextEl = document.querySelector(".carousel__card-text");
const leftBtn = document.querySelector(".carousel__btn_type_left");
const rightBtn = document.querySelector(".carousel__btn_type_right");
const flipBtn = document.querySelector(".carousel__btn_type_flip");

function initializeCarouselElements() {
  if (elementsInitialized) {
    return;
  }

  leftBtn.addEventListener("click", () => {
    if (!currentDeck || currentIndex === 0) {
      return;
    }
    currentIndex -= 1;
    showingQuestion = true;
    updateDisplay();
  });

  rightBtn.addEventListener("click", () => {
    if (!currentDeck || currentIndex === currentDeck.cards.length - 1) {
      return;
    }
    currentIndex += 1;
    showingQuestion = true;
    updateDisplay();
  });

  flipBtn.addEventListener("click", () => {
    if (!currentDeck) {
      return;
    }
    showingQuestion = !showingQuestion;
    updateDisplay();
  });

  elementsInitialized = true;
}

function getCarouselTitleString(deckName, current, total) {
  return `${deckName} · ${current}/${total}`;
}

function updateDisplay() {
  if (!currentDeck || !elementsInitialized) {
    return;
  }

  const currentCard = currentDeck.cards[currentIndex];

  if (showingQuestion) {
    carouselCardTextEl.textContent = currentCard.question;
    carouselCardTextEl.classList.remove("carousel__card_color_white");
    removeColorClasses(carouselCardTextEl);
    const deckColorName = hexToString(currentDeck.color);
    carouselCardTextEl.classList.add(`carousel__card_color_${deckColorName}`);
  } else {
    carouselCardTextEl.textContent = currentCard.answer;
    removeColorClasses(carouselCardTextEl);
    carouselCardTextEl.classList.add("carousel__card_color_white");
  }

  carouselTitleEl.textContent = getCarouselTitleString(
    currentDeck.name,
    currentIndex + 1,
    currentDeck.cards.length,
  );

  //might need a helper function.
  leftBtn.disabled = currentIndex === 0;
  leftBtn.classList.toggle("carousel__btn_disabled", currentIndex === 0);
  rightBtn.disabled = currentIndex === currentDeck.cards.length - 1;
  rightBtn.classList.toggle(
    "carousel__btn_disabled",
    currentIndex === currentDeck.cards.length - 1,
  );
}

export function renderCarouselView(deck) {
  initializeCarouselElements();
  currentDeck = deck;
  currentIndex = 0;
  showingQuestion = true;
  updateDisplay();
}
