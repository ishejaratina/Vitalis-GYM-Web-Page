/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("open");

    // Accessibility
    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

// Close menu when a navigation link is clicked
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (navLinks && menuToggle) {
      navLinks.classList.remove("active");
      menuToggle.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

/*NAVBAR SCROLL EFFECT*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
});

/* SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(
  ".about, .program-card, .stat, .join",
);

const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        // Stop observing after animation
        revealOnScroll.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  element.classList.add("hidden");
  revealOnScroll.observe(element);
});

/*  ANIMATED STATISTICS COUNTER */

const statsSection = document.querySelector(".stats");
const statNumbers = document.querySelectorAll(".stat h2");

let statsAnimated = false;

function animateCounter(element) {
  const text = element.innerText;

  if (text.includes("/")) {
    return;
  }

  // Extract number from text
  const number = parseInt(text.replace(/\D/g, ""));

  // Get symbol after number
  const suffix = text.replace(/[0-9]/g, "");

  let start = 0;

  const duration = 1500;

  const increment = Math.ceil(number / (duration / 16));

  const counter = setInterval(() => {
    start += increment;

    if (start >= number) {
      element.innerText = number + suffix;
      clearInterval(counter);
    } else {
      element.innerText = start + suffix;
    }
  }, 16);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;

        statNumbers.forEach((stat) => {
          animateCounter(stat);
        });

        statsObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.5,
  },
);

if (statsSection) {
  statsObserver.observe(statsSection);
}

/*ACTIVE NAVIGATION LINK*/

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");

    const link = item.getAttribute("href");

    if (link === `#${currentSection}`) {
      item.classList.add("active");
    }
  });
});

/*SCROLL TO TOP BUTTON */

const scrollTopButton = document.createElement("button");

scrollTopButton.classList.add("scroll-top");

scrollTopButton.innerHTML = "↑";

scrollTopButton.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(scrollTopButton);

// Show button when scrolling down
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTopButton.classList.add("visible");
  } else {
    scrollTopButton.classList.remove("visible");
  }
});

// Scroll to top
scrollTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* PROGRAM CARD HOVER EFFECT */

const programCards = document.querySelectorAll(".program-card");

programCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;

    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;

    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.transform = `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

/*PAGE LOADED*/

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");

  console.log("VITALIS Gym Website Loaded Successfully ");
});
