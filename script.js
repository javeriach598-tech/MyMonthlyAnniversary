// Flower Garden Interactive Elements
document.addEventListener("DOMContentLoaded", function () {
  // Surprise Box Logic (main box)
  const surpriseBox = document.getElementById("surpriseBox");
  const surpriseImage = document.getElementById("surpriseImage");
  if (surpriseBox && surpriseImage) {
    surpriseBox.addEventListener("click", function () {
      if (!surpriseBox.classList.contains("open")) {
        surpriseBox.classList.add("open");
        var instruction = surpriseBox.parentElement.querySelector(
          ".surprise-instruction"
        );
        if (instruction) instruction.style.display = "none";
        surpriseImage.classList.add("pop-bounce");
        setTimeout(() => surpriseImage.classList.remove("pop-bounce"), 900);
      }
    });
  }

  // Unique pop out for each gallery image
  const popAnimations = [
    "pop-bounce",
    "pop-rotate",
    "pop-jump",
    "pop-flip",
    "pop-glow",
    "pop-swing",
    "pop-shake",
  ];
  for (let i = 1; i <= 7; i++) {
    const box = document.getElementById("surpriseBox" + i);
    const img = document.getElementById("surpriseImage" + i);
    if (box && img) {
      box.addEventListener("click", function () {
        if (!box.classList.contains("open")) {
          box.classList.add("open");
          var instruction = box.parentElement.querySelector(
            ".surprise-instruction"
          );
          if (instruction) instruction.style.display = "none";
          img.classList.add(popAnimations[i - 1]);
          setTimeout(() => img.classList.remove(popAnimations[i - 1]), 1000);
        }
      });
    }
  }

  // Initialize flower garden interaction
  const flowerGarden = document.querySelector(".flower-garden-section");
  const flowerHoverAreas = document.querySelectorAll(".flower-hover-area");
  const flowerMessage = document.querySelector(".flower-message");

  // Add floating hearts container if it doesn't exist
  if (!document.querySelector(".floating-hearts")) {
    const floatingHearts = document.createElement("div");
    floatingHearts.className = "floating-hearts";
    flowerGarden.appendChild(floatingHearts);
  }

  // Function to create a floating heart
  function createFloatingHeart(x, y) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "❤";
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.animationDuration = `${8 + Math.random() * 7}s`;
    heart.style.animationDelay = `${Math.random() * 2}s`;

    const floatingHearts = document.querySelector(".floating-hearts");
    floatingHearts.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
      heart.remove();
    }, 15000);
  }

  // Show flower hover areas with delay
  setTimeout(() => {
    flowerHoverAreas.forEach((area, index) => {
      setTimeout(() => {
        area.classList.add("active");
      }, index * 300);
    });
  }, 1000);

  // Initialize tooltips with colors and position them correctly
  flowerHoverAreas.forEach((area) => {
    const tooltip = area.querySelector(".flower-tooltip");
    const color = area.getAttribute("data-color");

    if (tooltip) {
      // Set tooltip colors
      tooltip.style.borderColor = color;
      tooltip.style.boxShadow = `0 5px 15px ${color}50`;

      // Add small heart icon at the beginning of tooltip
      const heartIcon = document.createElement("span");
      heartIcon.innerHTML = "❤️ ";
      heartIcon.style.fontSize = "14px";
      heartIcon.style.marginRight = "5px";
      tooltip.prepend(heartIcon);

      // Determine tooltip position based on its vertical location
      const areaTop = parseFloat(area.style.top);

      // If the area is in the upper part of the image (less than 45%),
      // place the tooltip below the hover area
      if (areaTop < 45) {
        tooltip.classList.add("flower-tooltip-top");
      } else {
        // Otherwise place it above the hover area
        tooltip.classList.add("flower-tooltip-bottom");
      }
    }

    // Set the hover area color based on the data attribute
    area.style.backgroundColor = `${color}30`;
    area.style.boxShadow = `0 0 15px ${color}70`;
  });

  // Handle hover area interactions
  flowerHoverAreas.forEach((area) => {
    area.addEventListener("mouseenter", (e) => {
      // Center message (kept for compatibility)
      const message = area.getAttribute("data-message");
      const color = area.getAttribute("data-color");

      // Create floating hearts
      const rect = area.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          createFloatingHeart(x, y);
        }, i * 200);
      }

      // Highlight the hover area with glow effect
      area.style.boxShadow = `0 0 30px ${color}90, 0 0 50px ${color}50`;
    });

    area.addEventListener("mouseleave", () => {
      const color = area.getAttribute("data-color");
      area.style.boxShadow = `0 0 15px ${color}70`;
    });
  });

  // Parallax effect on mouse move
  let isHoveringGarden = false;
  const gardenImage = document.querySelector(".flower-image-container");

  flowerGarden.addEventListener("mouseenter", () => {
    isHoveringGarden = true;
  });

  flowerGarden.addEventListener("mousemove", (e) => {
    if (!isHoveringGarden) return;

    const { left, top, width, height } = gardenImage.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gardenImage.style.transform = `translateY(0) rotateX(${y * 5}deg) rotateY(${
      x * 5
    }deg)`;
  });

  flowerGarden.addEventListener("mouseleave", () => {
    isHoveringGarden = false;
    gardenImage.style.transform = "translateY(0) rotateX(0) rotateY(0)";
  });
});

// Love Question Interactive Buttons
document.addEventListener("DOMContentLoaded", function () {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const loveMessage = document.querySelector(".love-message");
  const heartsContainer = document.querySelector(".hearts-container");
  const audio = new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2217/2217-preview.mp3"
  );

  // Array of teasing messages
  const teasingMessages = [
    "Are you sure?",
    "Think again!",
    "Really? 😏",
    "Come on!",
    "Don't be shy!",
    "Try again!",
    "Not a chance!",
    "Click yes instead!",
    "Don't resist!",
    "Yes is the way!",
    "Click if you can!",
    "Too slow!",
    "Almost had it!",
    "Not so fast!",
    "Try harder!",
    "Just say yes! 💕",
  ];

  // Function to get a random teasing message
  function getRandomTeasingMessage() {
    const randomIndex = Math.floor(Math.random() * teasingMessages.length);
    return teasingMessages[randomIndex];
  }

  // Function to update button size based on text
  function updateButtonSize(button) {
    // Reset styles to get accurate measurements
    const originalStyles = {
      position: button.style.position,
      display: button.style.display,
      width: button.style.width,
      height: button.style.height,
      minWidth: button.style.minWidth,
      maxWidth: button.style.maxWidth,
    };

    // Set temporary styles for measurement
    button.style.position = "static";
    button.style.display = "inline-block";
    button.style.width = "auto";
    button.style.height = "auto";
    button.style.minWidth = "";
    button.style.maxWidth = "200px"; // Prevent excessive width

    // Get the natural size of the content
    const contentWidth = button.scrollWidth;
    const contentHeight = button.scrollHeight;

    // Calculate padding (accounting for border-box sizing)
    const computedStyle = window.getComputedStyle(button);
    const paddingX =
      parseFloat(computedStyle.paddingLeft) +
      parseFloat(computedStyle.paddingRight);
    const paddingY =
      parseFloat(computedStyle.paddingTop) +
      parseFloat(computedStyle.paddingBottom);

    // Calculate final dimensions
    const newWidth = Math.min(contentWidth + paddingX, 200); // Cap at 200px
    const newHeight = contentHeight + paddingY;

    // Apply new size
    button.style.width = newWidth + "px";
    button.style.height = newHeight + "px";

    // Restore original styles
    Object.assign(button.style, originalStyles);

    return { width: newWidth, height: newHeight };
  }

  // Function to move the No button to a new position
  function moveNoButton() {
    const container = document.querySelector(".button-container");
    const containerRect = container.getBoundingClientRect();
    const yesBtnRect = yesBtn.getBoundingClientRect();

    // First update the button size with the new text
    noBtn.textContent = getRandomTeasingMessage();
    updateButtonSize(noBtn);

    // Make the button position absolute for movement
    noBtn.style.position = "absolute";

    // Calculate new position (avoiding the Yes button area)
    const minX = 20; // Minimum distance from left
    const maxX = containerRect.width - noBtn.offsetWidth - 20; // Maximum distance from right
    const minY = yesBtnRect.bottom - containerRect.top + 20; // Below the Yes button
    const maxY = containerRect.height - noBtn.offsetHeight - 20; // Maximum distance from bottom

    // Generate random position within bounds
    const randomX = Math.max(minX, Math.random() * maxX);
    const randomY = Math.min(
      maxY,
      Math.max(
        minY,
        yesBtnRect.bottom - containerRect.top + 10 + Math.random() * 50
      )
    );

    // Apply new position with smooth transition
    noBtn.style.transition = "all 0.4s ease-out";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
  }

  // Style the Yes button
  yesBtn.style.color = "#ffffff"; // White text for better contrast
  yesBtn.style.padding = "12px 30px"; // Match the padding with the No button

  // Initial setup for the No button
  noBtn.style.position = "relative";
  noBtn.style.transition = "all 0.3s ease";
  noBtn.style.whiteSpace = "nowrap";
  noBtn.style.overflow = "hidden";
  noBtn.style.padding = "12px 30px"; // Match the Yes button padding
  noBtn.style.boxSizing = "border-box";
  noBtn.style.textAlign = "center";
  noBtn.style.color = "#ff6b6b"; // Match the border color
  noBtn.style.minWidth = "100px"; // Minimum width for better appearance
  noBtn.style.width = "auto"; // Let it size to content
  noBtn.style.height = "auto"; // Let it size to content
  noBtn.style.marginTop = "10px"; // Add some space above the No button

  // Set initial sizes
  updateButtonSize(noBtn);
  updateButtonSize(yesBtn);

  // Update the event listener for the No button
  noBtn.addEventListener("click", function (e) {
    e.preventDefault(); // Prevent any default behavior
    moveNoButton();
  });

  // Function to show romantic message with animation
  function showRomanticMessage(elementId, delay) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const message = document.getElementById(elementId);
        if (message) {
          message.classList.remove("hidden");

          // Trigger the animation by adding the visible class after a small delay
          setTimeout(() => {
            message.classList.add("visible");

            // Scroll to the message smoothly
            message.scrollIntoView({ behavior: "smooth", block: "center" });

            // Add hearts animation
            createHearts(15);

            resolve();
          }, 50);
        }
      }, delay);
    });
  }

  // When Yes is clicked
  yesBtn.addEventListener("click", async function () {
    // Play the sound
    audio.play();

    // Show the love message section
    const loveMessageSection = document.getElementById("loveMessageSection");
    loveMessageSection.style.display = "block";
    loveMessageSection.classList.add("visible");

    // Hide the buttons
    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    // Create hearts animation
    createHearts(20);

    try {
      // Show first romantic message after 1 second
      await showRomanticMessage("romanticMessageContainer", 1000);

      // Show additional romantic message after 2 more seconds
      await showRomanticMessage("additionalRomanticMessage", 2000);

      // Add more hearts at the end
      createHearts(30);
    } catch (error) {
      console.error("Error showing romantic messages:", error);
    }
  });

  // Close love message when clicking outside the content
  document.addEventListener("click", function (e) {
    const loveMessageSection = document.getElementById("loveMessageSection");
    const loveContent = document.querySelector(".love-message-content");

    if (
      loveMessageSection &&
      loveMessageSection.classList.contains("visible") &&
      !loveContent.contains(e.target)
    ) {
      loveMessageSection.classList.remove("visible");
    }
  });

  function createHearts(count) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        createHeart();
      }, i * 200);
    }
  }

  function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDelay = Math.random() * 2 + "s";

    heartsContainer.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
});

// Function to open gift boxes
function openGiftBox(element, boxNumber) {
  const giftBox = element.closest(".gift-box-large");
  const isOpened = giftBox.classList.contains("opened");

  if (!isOpened) {
    giftBox.classList.add("opened");

    // // Play sound
    const audio = document.getElementById("surpriseSound");
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((e) => console.log("Audio play failed:", e));
    }

    // Create multiple hearts bursting with individual animations
    const heartsBurst = giftBox.querySelector(".hearts-burst");
    if (heartsBurst) {
      for (let i = 0; i < 12; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.position = "absolute";
        heart.style.fontSize = "2rem";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "100";

        const angle = (i / 12) * Math.PI * 2;
        const distance = 200;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        // Create keyframe animation dynamically
        const keyframes = `
                    @keyframes heartBurst${boxNumber}_${i} {
                        0% {
                            opacity: 1;
                            transform: translate(-50%, -50%) scale(1);
                        }
                        100% {
                            opacity: 0;
                            transform: translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0);
                        }
                    }
                `;

        // Add keyframes to document
        if (!document.getElementById(`keyframes-${boxNumber}-${i}`)) {
          const style = document.createElement("style");
          style.id = `keyframes-${boxNumber}-${i}`;
          style.innerHTML = keyframes;
          document.head.appendChild(style);
        }

        heart.style.animation = `heartBurst${boxNumber}_${i} 1.5s ease-out forwards`;
        heartsBurst.appendChild(heart);

        setTimeout(() => heart.remove(), 1500);
      }
    }
  } else {
    giftBox.classList.remove("opened");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize elements
  const canvas = document.getElementById("confetti");
  const audio = document.getElementById("surpriseSound");
  const bgMusic = document.getElementById("backgroundMusic");

  // Initialize particles.js
  if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
      particles: {
        number: { value: 30, density: { enable: true, value_area: 800 } },
        color: { value: ["#ff6b6b", "#4ecdc4", "#ffd166", "#ef476f"] },
        shape: {
          type: ["circle", "triangle", "star"],
          stroke: { width: 0, color: "#000000" },
          polygon: { nb_sides: 5 },
        },
        opacity: {
          value: 0.5,
          random: true,
          anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false },
        },
        size: {
          value: 8,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.1, sync: false },
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#ff9ff3",
          opacity: 0.4,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: { enable: true, rotateX: 600, rotateY: 1200 },
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true,
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 1 } },
          push: { particles_nb: 4 },
        },
      },
      retina_detect: true,
    });
  }

  // Create floating hearts and flowers
  function createFloatingElements() {
    const elements = ["❤️", "💖", "💕", "💗", "💓", "💝", "💘", "💞"];
    const colors = [
      "#ff6b6b",
      "#ff9ff3",
      "#f368e0",
      "#ff9f1c",
      "#ef476f",
      "#ffd166",
    ];

    setInterval(() => {
      const element = document.createElement("div");
      const isHeart = Math.random() > 0.3;

      if (isHeart) {
        element.className = "floating-element heart";
        element.textContent =
          elements[Math.floor(Math.random() * elements.length)];
        element.style.left = Math.random() * 100 + "vw";
        element.style.fontSize = Math.random() * 20 + 20 + "px";
        element.style.animationDuration = Math.random() * 10 + 10 + "s";
        element.style.opacity = Math.random() * 0.5 + 0.3;
        element.style.color = colors[Math.floor(Math.random() * colors.length)];
      } else {
        element.className = "floating-element flower";
        element.style.left = Math.random() * 100 + "vw";
        element.style.width = Math.random() * 30 + 20 + "px";
        element.style.height = element.style.width;
        element.style.animationDuration = Math.random() * 15 + 15 + "s";
        element.style.opacity = Math.random() * 0.5 + 0.2;

        // Add flower petals
        for (let i = 0; i < 5; i++) {
          const petal = document.createElement("div");
          petal.style.position = "absolute";
          petal.style.width = "100%";
          petal.style.height = "100%";
          petal.style.background = `radial-gradient(circle, #ff9ff3 0%, ${
            colors[Math.floor(Math.random() * colors.length)]
          } 100%)`;
          petal.style.borderRadius = "50%";
          petal.style.transform = `rotate(${i * 72}deg) translateX(50%)`;
          petal.style.transformOrigin = "0 0";
          element.appendChild(petal);
        }
      }

      document.body.appendChild(element);

      // Remove element after animation completes
      setTimeout(() => {
        element.remove();
      }, 30000);
    }, 1000);
  }

  // Start creating floating elements
  createFloatingElements();

  // Array of surprise messages and effects
  const surprises = [
    {
      message: "You're the love of my life! ❤️",
      effect: "heart-beat",
      color: "#ff6b6b",
    },
    {
      message: "Every moment with you is special! ✨",
      effect: "pulse",
      color: "#4ecdc4",
    },
    {
      message: "You make my heart skip a beat! 💓",
      effect: "jump",
      color: "#ff9ff3",
    },
    {
      message: "You're my sunshine on a cloudy day! ☀️",
      effect: "rotate",
      color: "#ffd166",
    },
    {
      message: "I'm so grateful for you! 🙏",
      effect: "rainbow",
      color: "#06d6a0",
    },
    {
      message: "You're my favorite hello and my hardest goodbye! 👋",
      effect: "bounce",
      color: "#118ab2",
    },
    {
      message: "You're my best friend and my soulmate! 💑",
      effect: "heart-beat",
      color: "#ef476f",
    },
    {
      message: "I love your beautiful smile! 😊",
      effect: "pulse",
      color: "#ffd166",
    },
    {
      message: "You make every day brighter! ✨",
      effect: "glow",
      color: "#ff9f1c",
    },
    {
      message: "I'm so lucky to have you! 🍀",
      effect: "rotate",
      color: "#2ec4b6",
    },
    {
      message: "You're my happy place! 🏡",
      effect: "heart-beat",
      color: "#e71d36",
    },
    {
      message: "I love your beautiful eyes! 👀",
      effect: "pulse",
      color: "#2ec4b6",
    },
    {
      message: "You're my favorite person to do nothing with! 🛋️",
      effect: "bounce",
      color: "#f72585",
    },
    {
      message: "I love you more than words can express! 💬",
      effect: "rainbow",
      color: "#4cc9f0",
    },
    {
      message: "You're my perfect match! 🔥",
      effect: "heart-beat",
      color: "#f72585",
    },
    {
      message: "I love our life together! 💕",
      effect: "pulse",
      color: "#4cc9f0",
    },
    {
      message: "You're my favorite notification! 📱",
      effect: "jump",
      color: "#4895ef",
    },
    {
      message: "I love you to the moon and back! 🌙",
      effect: "glow",
      color: "#560bad",
    },
    {
      message: "You're my favorite thought! 💭",
      effect: "rotate",
      color: "#b5179e",
    },
    {
      message: "I fall in love with you more every day! 💘",
      effect: "heart-beat",
      color: "#f72585",
    },
  ];

  // Create and display surprise items
  const surpriseContainer = document.querySelector(".surprise-container");

  // Create all surprise items in a grid
  surprises.forEach((surprise, index) => {
    const surpriseItem = document.createElement("div");
    surpriseItem.className = "surprise-item";
    surpriseItem.style.background = `linear-gradient(135deg, ${surprise.color} 0%, ${surprise.color}dd 100%)`;
    surpriseItem.dataset.index = index;

    const content = document.createElement("div");
    content.className = "surprise-content";
    content.innerHTML = `
            <h2>🎁</h2>
            <p class="hidden-message">${surprise.message}</p>
        `;

    surpriseItem.appendChild(content);
    surpriseContainer.appendChild(surpriseItem);

    // Add click event to reveal message
    surpriseItem.addEventListener("click", function (e) {
      e.stopPropagation();
      const isRevealed = this.classList.contains("revealed");

      if (!isRevealed) {
        this.classList.add("revealed");

        // Apply effect and play sound after a short delay for the box opening animation
        setTimeout(() => {
          applyEffect(this, surprise.effect, surprise.color);
          playSound();
          createConfetti();
        }, 300);
      } else {
        this.classList.remove("revealed");
      }
    });
  });

  // Apply different effects based on the surprise
  function applyEffect(element, effect, color) {
    element.style.backgroundColor = color + "20"; // Add transparency

    switch (effect) {
      case "heart-beat":
        element.classList.add("heart-beat");
        break;
      case "pulse":
        element.style.animation = "pulse 1s";
        break;
      case "jump":
        element.style.animation = "jump 0.5s";
        break;
      case "rotate":
        element.style.animation = "rotate 1s";
        break;
      case "rainbow":
        element.querySelector("h2").classList.add("rainbow-text");
        break;
      case "glow":
        element.style.boxShadow = `0 0 20px ${color}`;
        break;
      case "bounce":
        element.style.animation = "bounce 0.5s";
        break;
    }

    // Remove animation after it completes
    setTimeout(() => {
      element.style.animation = "";
    }, 1000);
  }

  // Confetti effect
  function createConfetti() {
    const confettiSettings = {
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: [
        "#ff0000",
        "#ff7300",
        "#fffb00",
        "#48ff00",
        "#00ffd5",
        "#002bff",
        "#7a00ff",
        "#ff00c8",
      ],
    };

    confetti({
      ...confettiSettings,
      angle: 60,
      origin: { x: 0 },
      particleCount: 25,
    });

    confetti({
      ...confettiSettings,
      angle: 120,
      origin: { x: 1 },
      particleCount: 25,
    });
  }

  // Add jump animation to CSS
  const style = document.createElement("style");
  style.textContent = `
        @keyframes jump {
            0% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0); }
        }
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        @keyframes glow {
            0% { box-shadow: 0 0 5px ${surprises[0].color}; }
            50% { box-shadow: 0 0 20px ${surprises[0].color}; }
            100% { box-shadow: 0 0 5px ${surprises[0].color}; }
        }
    `;
  document.head.appendChild(style);

  // Add confetti.js if not already loaded
  if (typeof confetti === "undefined") {
    const confettiScript = document.createElement("script");
    confettiScript.src =
      "https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js";
    document.head.appendChild(confettiScript);
  }
});

// Function to create floating elements for specific sections
function initAnniversaryFloatingElements() {
  // Array of heart, flower, and love emojis
  const anniversaryHeartEmojis = [
    "❤️",
    "💖",
    "💕",
    "💗",
    "💓",
    "💝",
    "💘",
    "💞",
  ];
  const anniversaryFlowerEmojis = ["🌹", "🌸", "💐", "🌺", "🌷", "🌼", "🏵️"];
  const anniversaryLoveEmojis = ["😍", "🥰", "😘", "💑", "👩‍❤️‍👨", "💏"];

  // Sections to add floating elements to
  const anniversarySections = [
    { selector: ".hero-section", count: 30 },
    { selector: ".love-question-section", count: 30 },
    { selector: ".flower-garden-section", count: 30 },
    { selector: ".centerpiece-section", count: 30 },
  ];

  // Function to create floating elements for a specific section
  function createFloatingElementsForSection(sectionElement, elementCount) {
    // Create container for floating elements if it doesn't exist
    let anniversaryFloatingContainer = sectionElement.querySelector(
      ".anniversary-floating-elements"
    );
    if (!anniversaryFloatingContainer) {
      anniversaryFloatingContainer = document.createElement("div");
      anniversaryFloatingContainer.className = "anniversary-floating-elements";
      sectionElement.appendChild(anniversaryFloatingContainer);
    }

    // Function to create a single floating element
    function createAnniversaryFloatingItem() {
      const anniversaryElement = document.createElement("div");
      anniversaryElement.className = "anniversary-floating-element";

      // Randomly select emoji type
      const anniversaryType = Math.floor(Math.random() * 3);
      let anniversaryEmojiArray, anniversaryElementClass;

      if (anniversaryType === 0) {
        anniversaryEmojiArray = anniversaryHeartEmojis;
        anniversaryElementClass = "anniversary-floating-heart";
      } else if (anniversaryType === 1) {
        anniversaryEmojiArray = anniversaryFlowerEmojis;
        anniversaryElementClass = "anniversary-floating-flower";
      } else {
        anniversaryEmojiArray = anniversaryLoveEmojis;
        anniversaryElementClass = "anniversary-floating-love";
      }

      // Set emoji
      anniversaryElement.textContent =
        anniversaryEmojiArray[
          Math.floor(Math.random() * anniversaryEmojiArray.length)
        ];
      anniversaryElement.classList.add(anniversaryElementClass);

      // Random position within the section
      const anniversaryLeft = Math.random() * 100;
      const anniversaryTop = Math.random() * 100;
      const anniversaryDuration = 10 + Math.random() * 15; // 10-25 seconds
      const anniversaryDelay = Math.random() * 3; // 0-3 seconds delay

      anniversaryElement.style.left = `${anniversaryLeft}%`;
      anniversaryElement.style.top = `${anniversaryTop}%`;
      anniversaryElement.style.animationDuration = `${anniversaryDuration}s`;
      anniversaryElement.style.animationDelay = `${anniversaryDelay}s`;

      // Add slight size variation for more natural look
      const anniversarySize = 0.7 + Math.random() * 0.8; // 0.7x to 1.5x size
      anniversaryElement.style.transform = `scale(${anniversarySize})`;

      anniversaryFloatingContainer.appendChild(anniversaryElement);

      // Remove element after animation completes and create new one
      setTimeout(() => {
        if (anniversaryElement.parentNode === anniversaryFloatingContainer) {
          anniversaryFloatingContainer.removeChild(anniversaryElement);
          // Create a new element to maintain count
          setTimeout(createAnniversaryFloatingItem, Math.random() * 2000);
        }
      }, (anniversaryDuration + anniversaryDelay) * 1000);
    }

    // Create initial elements for this section
    for (let anniversaryI = 0; anniversaryI < elementCount; anniversaryI++) {
      setTimeout(createAnniversaryFloatingItem, anniversaryI * 100);
    }
  }

  // Initialize floating elements for each section
  anniversarySections.forEach((section) => {
    const sectionElement = document.querySelector(section.selector);
    if (sectionElement) {
      createFloatingElementsForSection(sectionElement, section.count);
    }
  });
}

// Cleanup function if needed
function cleanupAnniversaryFloatingElements() {
  const anniversaryContainers = document.querySelectorAll(
    ".anniversary-floating-elements"
  );
  anniversaryContainers.forEach((container) => {
    container.remove();
  });
}

// Initialize floating elements when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Wait a bit for all sections to load
  setTimeout(initAnniversaryFloatingElements, 500);
});

// Optional: Reinitialize if needed
function reinitAnniversaryFloating() {
  cleanupAnniversaryFloatingElements();
  initAnniversaryFloatingElements();
}
