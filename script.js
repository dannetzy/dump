const cards = [
  { text: "das Buch", image: "images/das_buch.png" },
  { text: "das Fenster", image: "images/das_fenster.png" },
  { text: "der Bleistift", image: "images/der_bleistift.png" },
  { text: "der Kuli", image: "images/der_kuli.png" },
  { text: "der Rucksack", image: "images/der_rucksack.png" },
  { text: "der Schwamm", image: "images/der_schwamm.png" },
  { text: "der Stuhl", image: "images/der_stuhl.png" },
  { text: "der Tisch", image: "images/der_tisch.png" },
  { text: "die Flasche", image: "images/die_flasche.png" },
  { text: "die Tür", image: "images/die_tur.png" },
  { text: "die Wanduhr", image: "images/die_wanduhr.png" }
];

function getRandomCards(cards) {
  return cards[Math.floor(Math.random() * cards.length)];
}

const flashImg = document.querySelector(".flash-img");
const flashText = document.querySelector(".flash-text");
const flashBtn = document.querySelector(".random-btn");

flashText.addEventListener("click", (ev) => {
  ev.target.classList.remove("blur");
})

flashBtn.addEventListener("click", () => {
  let card;

  do {
    card = getRandomCards(cards);
  } while (flashText.textContent === card.text);

  flashText.classList.add("blur");
  flashImg.src = card.image;
  flashText.textContent = card.text;
});