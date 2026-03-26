// HERO ANIMATION
lottie.loadAnimation({
  container: document.getElementById("heroAnim"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "https://assets2.lottiefiles.com/packages/lf20_touohxv0.json"
});

// CARD ANIMATIONS
const card1 = lottie.loadAnimation({
  container: document.getElementById("card1"),
  renderer: "svg",
  loop: true,
  autoplay: false,
  path: "https://assets2.lottiefiles.com/packages/lf20_kkflmtur.json"
});

const card2 = lottie.loadAnimation({
  container: document.getElementById("card2"),
  renderer: "svg",
  loop: true,
  autoplay: false,
  path: "https://assets2.lottiefiles.com/packages/lf20_usmfx6bp.json"
});

const card3 = lottie.loadAnimation({
  container: document.getElementById("card3"),
  renderer: "svg",
  loop: true,
  autoplay: false,
  path: "https://assets2.lottiefiles.com/packages/lf20_jbrw3hcz.json"
});

// HOVER PLAY
document.querySelectorAll(".card").forEach((card, index) => {
  card.addEventListener("mouseenter", () => {
    if(index === 0) card1.play();
    if(index === 1) card2.play();
    if(index === 2) card3.play();
  });
});

// FOOTER ANIMATION
lottie.loadAnimation({
  container: document.getElementById("footerAnim"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "https://assets2.lottiefiles.com/packages/lf20_5ngs2ksb.json"
});