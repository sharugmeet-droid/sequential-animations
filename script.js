// Function to animate a box and return a promise that resolves after animation
function animateBox(box) {
  return new Promise((resolve) => {
    box.classList.add("active");
    setTimeout(() => {
      resolve();
    }, 1000); // Duration matches CSS transition
  });
}

// Play animations in sequence
async function playAnimations() {
  const boxes = document.querySelectorAll(".animation-box");
  for (let box of boxes) {
    await animateBox(box);
  }
}

// Start animations when page loads
window.addEventListener("load", playAnimations);
