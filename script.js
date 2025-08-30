const message = `I don’t even know if you’ll ever read this.\nBut if you do… I want you to know, you were never meant to feel uneasy because of me.\n\nWe only met once but I wished I could’ve seen you more. I wanted to keep you safe, and I hope I never made you feel anything less.I just wonder… if timing had been different, if space had been kinder, would it have ended differently?\n\nAnyway, I accepted the job in Penang. The one you wished me good luck for. I hope you are always safe, \nand quietly well.\n\nIm sorry, thank u, love u <3 ∞`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
