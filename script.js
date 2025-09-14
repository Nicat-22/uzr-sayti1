const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

let noClicks = 0;
const noMessages = [
  "Eminsən? 🤔",
  "Dəqiq əminsən? 😟",
  "Bir də düşün... 🙄",
  "Yox desən ölərəm 💔",
  "Həqiqi ölərəm 😢",
  "Çox amma çox pis olaram 😭",
  "Son dəfə düşün 🙏"
];

noBtn.addEventListener("click", () => {
  if (noClicks < noMessages.length) {
    noBtn.textContent = noMessages[noClicks];
    noClicks++;
    yesBtn.classList.add("grow");
    setTimeout(() => yesBtn.classList.remove("grow"), 300);
  } else {
    // ən sonda yaşıl bütün ekranı tutsun
    yesBtn.classList.add("fullscreen");
    noBtn.style.display = "none";
  }
});

yesBtn.addEventListener("click", () => {
  page1.classList.add("hidden");
  page2.classList.remove("hidden");

  // 3 saniyədən sonra avtomatik 3-cü səhifəyə keçid
  setTimeout(() => {
    page2.classList.add("hidden");
    page3.classList.remove("hidden");
  }, 3000);
});
