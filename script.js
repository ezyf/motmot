const message = `Hii babey,\nIt’s been another month, and I find myself wanting to tell you how grateful I am for you. For the way you make me feel understood, even when I can’t find the right words to explain what’s in my head. You always make me feel like I can breathe a little easier, like I don’t have to carry everything alone.\n\nYou have this way of making me feel valued—not just loved, but truly seen and appreciated. When you look at me, I feel like you’re seeing all of me, and somehow that doesn’t scare you away. That means more to me than you probably know. I appreciate how you always give time for me and space when needed. You believe in me when I forget to believe in myself.\n\nThank you for being patient with me. Thank you for showing up, consistently and quietly, in all the ways that matter. Thank you for choosing to love me not just on the good days, but on the messy ones too.\n\nI don’t know what the future holds for us, but I know I want to keep discovering it with you. You make me excited about tomorrow in a way I never expected.\nHere’s to us, to this month, and to all the months that come after.\n\nAll my love,\n\nyour cutie gf ezy >w<`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";

    const pages = message.split(/(?<=believe in me when I)/g); // Split message into pages after the word "change"
    let currentPage = 0;
    let i = 0;

    // Create and append the Back button at the top of the page
    let backButton = document.getElementById("backButton");
    if (!backButton) {
      backButton = document.createElement("button");
      backButton.textContent = "Back";
      backButton.id = "backButton";
      backButton.style.position = "absolute";
      backButton.style.top = "10px";
      backButton.style.left = "10px";
      backButton.style.padding = "10px 20px";
      backButton.style.backgroundColor = "#f0f0f0"; // Match color palette
      backButton.style.color = "#333";
      backButton.style.border = "none";
      backButton.style.borderRadius = "5px";
      backButton.style.cursor = "pointer";
      backButton.style.display = "none"; // Initially hidden
      document.body.appendChild(backButton);
    }

    backButton.addEventListener("click", () => {
      currentPage = 0;
      i = 0;
      typedText.innerHTML = ""; // Clear the text
      backButton.style.display = "none"; // Hide the Back button
      typeWriter();
    });

    function typeWriter() {
      if (currentPage < pages.length) {
        if (i < pages[currentPage].length) {
          typedText.innerHTML += pages[currentPage].charAt(i);
          i++;
          setTimeout(typeWriter, 30);
        } else {
          // Move to the next page
          currentPage++;
          if (currentPage < pages.length) {
            setTimeout(() => {
              typedText.innerHTML = ""; // Clear the current page content
              i = 0; // Reset character index for the new page
              typeWriter();
            }, 1000); // Pause before showing the next page
          } else {
            backButton.style.display = "block"; // Show the Back button on the last page
          }
        }
      }
    }

    typeWriter();
  }, 600);
}

function addBackgroundMusic() {
  let audio = document.getElementById("bgMusic");
  if (!audio) {
    audio = document.createElement("audio");
    audio.id = "bgMusic";
    audio.src = "C:/Users/User/OneDrive/Desktop/him/@coldplay - Yellow (Lyrics).mp3"; // Path to the music file
    audio.loop = true; // Enable looping
    audio.volume = 0.5; // Set initial volume (optional)
    document.body.appendChild(audio);
  }
  audio.play().catch((error) => {
    console.error("Autoplay failed. User interaction required.", error);
  });
}

// Start background music after user interaction
document.addEventListener("click", () => {
  addBackgroundMusic();
}, { once: true });
