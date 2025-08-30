// Smooth Scroll Animation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Progress bar animation on scroll
window.addEventListener("scroll", () => {
  const bars = document.querySelectorAll(".progress-bar");
  const triggerPoint = window.innerHeight;

  bars.forEach((bar) => {
    const barTop = bar.getBoundingClientRect().top;
    if (barTop < triggerPoint) {
      bar.style.width =
        bar.style.width || bar.getAttribute("style").split(":")[1];
    }
  });
});
