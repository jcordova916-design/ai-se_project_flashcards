import { decks, getDeckByID } from "./decks.js";
import { stringToHex, hexToString, removeColorClasses } from "./colorMap.js";
import { renderCarouselView } from "./carousel.js";

//while researching, i saw this pattern online and wanted to try it out.
let templateEl;
let decksContainerEl;
let homeSection;
let notFoundSection;
let carouselSection;
let mainEl;

function createDeckEl(item) {
  const deckEl = templateEl.content.querySelector("li").cloneNode(true);
  const deckTitleEl = deckEl.querySelector(".deck__title");
  deckTitleEl.textContent = item.name;
  const deckColor = item.color;
  const deckCountEl = deckEl.querySelector(".deck__count");
  deckCountEl.textContent = `${item.cards.length} cards`;

  const deckLinkEl = deckEl.querySelector(".deck__link");
  if (deckLinkEl) {
    deckLinkEl.href = `#carousel/${item.id}`;
  }
  deckLinkEl.setAttribute("aria-label", `View ${item.name} flashcards`);
  const deckColorHex = hexToString(item.color);
  const deckColorClass = `deck_color_${deckColorHex}`;

  deckEl.classList.add(deckColorClass);

  return deckEl;
}

function renderDeckEl(item) {
  const deckEl = createDeckEl(item);
  decksContainerEl.prepend(deckEl);
}

function setupDeckDeleteButtons() {
  const deckDeleteBtn = decksContainerEl.querySelectorAll(".deck__delete-btn");
  deckDeleteBtn.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const buttonClicked = event.target;
      const deckToRemove = buttonClicked.closest("li");
      if (deckToRemove) {
        deckToRemove.remove();
      }
    });
  });
}

function renderView() {
  const hash = window.location.hash;

  if (hash === "#home" || hash === "") {
    homeSection.style.display = "block";
    notFoundSection.style.display = "none";
    carouselSection.style.display = "none";
    mainEl.classList.remove("page__main-content-carousel");
    return;
  }

  if (hash.startsWith("#carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (deck) {
      homeSection.style.display = "none";
      notFoundSection.style.display = "none";
      carouselSection.style.display = "flex";
      mainEl.classList.add("page__main-content-carousel");
      renderCarouselView(deck);
      return;
    }
  }

  homeSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "block";
  mainEl.classList.remove("page__main-content-carousel");
}

function init() {
  templateEl = document.querySelector("#deck-template");
  decksContainerEl = document.querySelector(".decks__list");
  homeSection = document.querySelector("#home");
  notFoundSection = document.querySelector("#not-found");
  carouselSection = document.querySelector("#carousel");
  mainEl = document.querySelector(".page__main-content");

  decks.forEach(renderDeckEl);
  setupDeckDeleteButtons();
  renderView();
}

window.addEventListener("DOMContentLoaded", init);
window.addEventListener("hashchange", renderView);
