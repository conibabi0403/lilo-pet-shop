const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

const quotes = [
  "Cats choose us; we don't own them.",
  "Time spent with cats is never wasted.",
  "In ancient times cats were worshipped as gods; they have not forgotten this.",
  "A cat will do what it wants when it wants.",
  "Cats leave paw prints on your heart forever."
];
const quoteBtn = document.getElementById('quoteBtn');
const quoteDisplay = document.getElementById('quoteDisplay');
if (quoteBtn && quoteDisplay) {
  quoteBtn.addEventListener('click', () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteDisplay.textContent = randomQuote;
  });
}
