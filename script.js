let yesSize = 1;

function playClick() {
  const sound = document.getElementById("clickSound");
  sound.currentTime = 0;
  sound.volume = 0.4;
  sound.play();
}

function startMusic() {
  const music = document.getElementById("bgMusic");
  music.volume = 0.4;
  music.play();
}

function noClick(){
  playClick();
  startMusic();

  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");

  const randomX = Math.random() * 200 - 100;
  const randomY = Math.random() * 80 - 40;

  noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

  yesSize += 0.2;
  yesBtn.style.transform = `scale(${yesSize})`;
}

function yesClick() {
  playClick();
  startMusic();

  document.querySelector(".container").innerHTML = `
    <h1>yeyyyyy our firstttt valentineee🥳😭❣💘💖🌹🎉😚💋💋
    <p>I promise to grow and love you better lets be together forever😘💞
    <img src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" width="200">
  `;
}
  `;
}function createHeart() {
  const heart = document.createElement("span");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "%";
  document.querySelector(".hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
  `;