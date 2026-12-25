const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const vocabulary = {
  A: {
    word: "Avarice",
    meaning: "Greed or an excessive desire for wealth.",
    quote: "O, I could play Ercles rarely, or a part to tear a cat in.",
    image: "images/a.jpg",
    wordAudio: "audio/a-word.mp3",
    quoteAudio: "audio/a-quote.mp3"
  },
  B: {
    word: "Beseech",
    meaning: "To ask or beg someone earnestly.",
    quote: "I beseech you, let his Grace go hence.",
    image: "images/b.jpg",
    wordAudio: "audio/b-word.mp3",
    quoteAudio: "audio/b-quote.mp3"
  },
  C: {
    word: "Canker",
    meaning: "Something that causes gradual corruption.",
    quote: "The canker galls the infants of the spring.",
    image: "images/c.jpg",
    wordAudio: "audio/c-word.mp3",
    quoteAudio: "audio/c-quote.mp3"
  },
  D: {
    word: "Dissemble",
    meaning: "To hide one's true feelings or intentions.",
    quote: "Look like the innocent flower, but be the serpent under 't.",
    image: "images/d.jpg",
    wordAudio: "audio/d-word.mp3",
    quoteAudio: "audio/d-quote.mp3"
  },
  E: {
    word: "Equivocation",
    meaning: "The use of ambiguous language.",
    quote: "I 'gin to be aweary of the sun.",
    image: "images/e.jpg",
    wordAudio: "audio/e-word.mp3",
    quoteAudio: "audio/e-quote.mp3"
  },
  F: {
    word: "Foul",
    meaning: "Evil, unpleasant or morally wrong.",
    quote: "Fair is foul, and foul is fair.",
    image: "images/f.jpg",
    wordAudio: "audio/f-word.mp3",
    quoteAudio: "audio/f-quote.mp3"
  },
  G: {
    word: "Generous",
    meaning: "Willing to give or share freely.",
    quote: "Be not afeard; the isle is full of noises.",
    image: "images/g.jpg",
    wordAudio: "audio/g-word.mp3",
    quoteAudio: "audio/g-quote.mp3"
  },
  H: {
    word: "Honour",
    meaning: "Respect, dignity and integrity.",
    quote: "What is that word 'honor'? Air.",
    image: "images/h.jpg",
    wordAudio: "audio/h-word.mp3",
    quoteAudio: "audio/h-quote.mp3"
  },
  I: {
    word: "Immortal",
    meaning: "Living forever; never dying.",
    quote: "So long as men can breathe or eyes can see, so long lives this.",
    image: "images/i.jpg",
    wordAudio: "audio/i-word.mp3",
    quoteAudio: "audio/i-quote.mp3"
  },
  J: {
    word: "Jealousy",
    meaning: "A feeling of envy or suspicion.",
    quote: "O, beware, my lord, of jealousy; it is the green-eyed monster.",
    image: "images/j.jpg",
    wordAudio: "audio/j-word.mp3",
    quoteAudio: "audio/j-quote.mp3"
  },
  K: {
    word: "Knavish",
    meaning: "Dishonest or mischievous.",
    quote: "There is some ill a-brewing towards my rest.",
    image: "images/k.jpg",
    wordAudio: "audio/k-word.mp3",
    quoteAudio: "audio/k-quote.mp3"
  },
  L: {
    word: "Loathsome",
    meaning: "Extremely unpleasant or disgusting.",
    quote: "These violent delights have violent ends.",
    image: "images/l.jpg",
    wordAudio: "audio/l-word.mp3",
    quoteAudio: "audio/l-quote.mp3"
  },
  M: {
    word: "Metamorphosed",
    meaning: "Changed completely in form or character.",
    quote: "Bless thee, Bottom! bless thee! thou art translated.",
    image: "images/m.jpg",
    wordAudio: "audio/m-word.mp3",
    quoteAudio: "audio/m-quote.mp3"
  },
  N: {
    word: "Noble",
    meaning: "Having high moral qualities.",
    quote: "This was the noblest Roman of them all.",
    image: "images/n.jpg",
    wordAudio: "audio/n-word.mp3",
    quoteAudio: "audio/n-quote.mp3"
  },
  O: {
    word: "Observancy",
    meaning: "The act of observing or paying attention.",
    quote: "No more be grieved at that which thou hast done.",
    image: "images/o.jpg",
    wordAudio: "audio/o-word.mp3",
    quoteAudio: "audio/o-quote.mp3"
  },
  P: {
    word: "Pernicious",
    meaning: "Causing great harm or damage.",
    quote: "Something is rotten in the state of Denmark.",
    image: "images/p.jpg",
    wordAudio: "audio/p-word.mp3",
    quoteAudio: "audio/p-quote.mp3"
  },
  Q: {
    word: "Quaint",
    meaning: "Attractively old-fashioned or unusual.",
    quote: "What a piece of work is a man!",
    image: "images/q.jpg",
    wordAudio: "audio/q-word.mp3",
    quoteAudio: "audio/q-quote.mp3"
  },
  R: {
    word: "Revenge",
    meaning: "The act of harming someone in return.",
    quote: "If you prick us, do we not bleed?",
    image: "images/r.jpg",
    wordAudio: "audio/r-word.mp3",
    quoteAudio: "audio/r-quote.mp3"
  },
  S: {
    word: "Sovereignty",
    meaning: "Supreme power or authority.",
    quote: "Uneasy lies the head that wears a crown.",
    image: "images/s.jpg",
    wordAudio: "audio/s-word.mp3",
    quoteAudio: "audio/s-quote.mp3"
  },
  T: {
    word: "Tempestuous",
    meaning: "Violent, stormy or full of strong emotions.",
    quote: "Hell is empty and all the devils are here.",
    image: "images/t.jpg",
    wordAudio: "audio/t-word.mp3",
    quoteAudio: "audio/t-quote.mp3"
  },
  U: {
    word: "Unkindly",
    meaning: "In an unfriendly or harsh manner.",
    quote: "Blow, blow, thou winter wind, thou art not so unkind.",
    image: "images/u.jpg",
    wordAudio: "audio/u-word.mp3",
    quoteAudio: "audio/u-quote.mp3"
  },
  V: {
    word: "Virtue",
    meaning: "A quality of moral goodness.",
    quote: "How far that little candle throws his beams!",
    image: "images/v.jpg",
    wordAudio: "audio/v-word.mp3",
    quoteAudio: "audio/v-quote.mp3"
  },
  W: {
    word: "Wherefore",
    meaning: "For what reason; why.",
    quote: "O Romeo, Romeo! wherefore art thou Romeo?",
    image: "images/w.jpg",
    wordAudio: "audio/w-word.mp3",
    quoteAudio: "audio/w-quote.mp3"
  },
  X: {
    word: "Xanthippe",
    meaning: "A name associated with a shrewish woman.",
    quote: "It was her husband's shapeless clothes.",
    image: "images/x.jpg",
    wordAudio: "audio/x-word.mp3",
    quoteAudio: "audio/x-quote.mp3"
  },
  Y: {
    word: "Yonder",
    meaning: "At some distance; over there.",
    quote: "But, soft! what light through yonder window breaks?",
    image: "images/y.jpg",
    wordAudio: "audio/y-word.mp3",
    quoteAudio: "audio/y-quote.mp3"
  },
  Z: {
    word: "Zeal",
    meaning: "Great enthusiasm or dedication.",
    quote: "Cowards die many times before their deaths.",
    image: "images/z.jpg",
    wordAudio: "audio/z-word.mp3",
    quoteAudio: "audio/z-quote.mp3"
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
    <p>"${item.quote}"</p>
    <img src="${item.image}" alt="${item.word}" style="max-width:100%;height:auto;margin:16px auto;display:block;">
    <p>Word MP3</p>
    <audio controls preload="none" src="${item.wordAudio}" style="width:100%;margin-bottom:10px;"></audio>
    <p>Quote MP3</p>
    <audio controls preload="none" src="${item.quoteAudio}" style="width:100%;"></audio>
  `;
}