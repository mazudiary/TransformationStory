document.addEventListener("DOMContentLoaded", () => {
  const transitionButton = document.getElementById("transitionButton");
  const pastImage = document.getElementById("pastImage");
  const loveReflectionImage = document.getElementById("loveReflectionImage"); // Get the new image element
  const futureImage = document.getElementById("futureImage");

  let currentState = 0; // 0: Past, 1: Love Reflection, 2: Future

  const images = [pastImage, loveReflectionImage, futureImage];
  const buttonTexts = ["SEE REFLECTION", "EMBRACE FUTURE", "RESTART JOURNEY"];
  const overlayTexts = [
    {
      h1: "The Weight of Chains",
      p: "Bound by past struggles, reaching for a distant hope...",
    },
    {
      h1: "Love's Echo",
      p: "A lifetime of shared moments, reflecting eternal youth...",
    },
    { h1: "Embracing Freedom", p: "Chains broken, new life taking flight." },
  ];

  function updateDisplay() {
    // Deactivate all images
    images.forEach((img) => img.classList.remove("active"));
    // Activate the current image
    images[currentState].classList.add("active");
    // Update button text
    transitionButton.textContent = buttonTexts[currentState];
    // Optionally update overlay texts if they were separate from the image-wrapper
    // For now, overlay text is part of the image-wrapper, so it updates automatically.
  }

  transitionButton.addEventListener("click", () => {
    currentState = (currentState + 1) % images.length; // Cycle through states
    updateDisplay();
  });

  // Initialize display on load
  updateDisplay();
});
