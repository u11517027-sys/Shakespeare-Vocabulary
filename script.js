
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const vocabulary = {
  A: {
    word: "Avarice",
    meaning: "Greed or an excessive desire for wealth."
  },
  B: {
    word: "Beseech",
    meaning: "To ask or beg someone earnestly."
  },
  C: {
    word: "Canker",
    meaning: "Something that causes gradual corruption."
  },
  D: {
    word: "Dissemble",
    meaning: "To hide one's true feelings or intentions."
  },
  E: {
    word: "Equivocation",
    meaning: "The use of ambiguous language."
  },
  F: {
    word: "Foul",
    meaning: "Evil, unpleasant or morally wrong."
  },
  G: {
    word: "Generous",
    meaning: "Willing to give or share freely."
  },
  H: {
    word: "Honour",
    meaning: "Respect, dignity and integrity."
  },
  I: {
    word: "Immortal",
    meaning: "Living forever; never dying."
  },
  J: {
    word: "Jealousy",
    meaning: "A feeling of envy or suspicion."
  },
  K: {
    word: "Knavish",
    meaning: "Dishonest or mischievous."
  },
  L: {
    word: "Loathsome",
    meaning: "Extremely unpleasant or disgusting."
  },
  M: {
    word: "Metamorphosed",
    meaning: "Changed completely in form or character."
  },
  N: {
    word: "Noble",
    meaning: "Having high moral qualities."
  },
  O: {
    word: "Observancy",
    meaning: "The act of observing or paying attention."
  },
  P: {
    word: "Pernicious",
    meaning: "Causing great harm or damage."
  },
  Q: {
    word: "Quaint",
    meaning: "Attractively old-fashioned or unusual."
  },
  R: {
    word: "Revenge",
    meaning: "The act of harming someone in return."
  },
  S: {
    word: "Sovereignty",
    meaning: "Supreme power or authority."
  },
  T: {
    word: "Tempestuous",
    meaning: "Violent, stormy or full of strong emotions."
  },
  U: {
    word: "Unkindly",
    meaning: "In an unfriendly or harsh manner."
  },
  V: {
    word: "Virtue",
    meaning: "A quality of moral goodness."
  },
  W: {
    word: "Wherefore",
    meaning: "For what reason; why."
  },
  X: {
    word: "Xanthippe",
    meaning: "A name associated with a shrewish woman."
  },
  Y: {
    word: "Yonder",
    meaning: "At some distance; over there."
  },
  Z: {
    word: "Zeal",
    meaning: "Great enthusiasm or dedication."
  }
};

const alphabetBox = document.getElementById("alphabet");
const wordDisplay = document.getElementById("word-display");

// Create A-Z buttons
alphabet.forEach(letter => {
  const button = document.createElement("button");

  button.textContent = letter;
  button.className = "letter-button";

  button.addEventListener("click", () => {
    showWord(letter, button);
  });

  alphabetBox.appendChild(button);
});

// Display selected word
function showWord(letter, selectedButton) {
  document.querySelectorAll(".letter-button")
    .forEach(button => button.classList.remove("active"));

  selectedButton.classList.add("active");

  const item = vocabulary[letter];

  wordDisplay.innerHTML = `
    <p class="eyebrow">LETTER ${letter}</p>
    <h3>${item.word}</h3>
    <p>${item.meaning}</p>
  `;
}
