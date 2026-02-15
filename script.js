const hamburger = document.createElement('div');
  hamburger.classList.add('hamburger');
  hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
  document.querySelector('nav').appendChild(hamburger);

  const navLinks = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active')
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  // Highlight active page
  const currentPage = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
  // ===== AUTO SLIDER (HERO SECTION) =====
let heroIndex = 0;
showHeroSlides();

function showHeroSlides() {
  let slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
  heroIndex++;
  if (heroIndex > slides.length) { heroIndex = 1 }
  slides[heroIndex - 1].style.display = "block";
  setTimeout(showHeroSlides, 5000); // change every 5s
}

// ===== AUTO-TYPING EFFECT =====
const autoTexts = document.querySelectorAll(".auto-text");

autoTexts.forEach(el => {
  const text = el.getAttribute("data-text");
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 60);
    }
  }
  typeWriter();
});

// ===== FEATURED PROPERTY SLIDER =====
let propertyIndex = 0;
showPropertySlides();

function showPropertySlides() {
  let slides = document.querySelectorAll(".property-card");
  for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
  propertyIndex++;
  if (propertyIndex > slides.length) propertyIndex = 1;
  slides[propertyIndex - 1].style.display = "block";
  setTimeout(showPropertySlides, 4000); // change every 4s
}

// ===== TESTIMONIAL SLIDER =====
let testimonialIndex = 0;
let testimonials = document.querySelectorAll(".testimonial");
let totalTestimonials = testimonials.length;
let direction = 1; // 1 for right, -1 for left

function showTestimonials() {
  let current = testimonialIndex;
  testimonialIndex = (testimonialIndex + direction + totalTestimonials) % totalTestimonials;
  let next = testimonialIndex;

  testimonials[current].classList.remove("active");
  testimonials[current].classList.add(direction === 1 ? "slide-out-left" : "slide-out-right");

  testimonials[next].classList.add("active");
  testimonials[next].classList.add(direction === 1 ? "slide-in-right" : "slide-in-left");

  setTimeout(() => {
    testimonials[current].classList.remove("slide-out-left", "slide-out-right");
    testimonials[next].classList.remove("slide-in-right", "slide-in-left");
  }, 800);

  setTimeout(showTestimonials, 5000); // slide every 5s
}

// Start slider when DOM is ready
document.addEventListener("DOMContentLoaded", showTestimonials);


// ===== CURRENT YEAR IN FOOTER =====
document.getElementById("year").textContent = new Date().getFullYear();



// ===== SCROLL TO TOP & BOTTOM =====
const scrollUp = document.getElementById("scrollUp");
const scrollDown = document.getElementById("scrollDown");

// Scroll up smoothly
scrollUp.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Scroll down smoothly
scrollDown.addEventListener("click", () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

// Show/hide scroll buttons on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    scrollUp.classList.remove("hide");
  } else {
    scrollUp.classList.add("hide");
  }

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
    scrollDown.classList.add("hide");
  } else {
    scrollDown.classList.remove("hide");
  }
});
