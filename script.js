// handle year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// theme toggle with localStorage
const themeToggle = document.getElementById("themeToggle");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const storedTheme = localStorage.getItem("nebulaflow-theme");

if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
  document.body.classList.add("dark");
}

function updateToggleIcon() {
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
}
updateToggleIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("nebulaflow-theme", isDark ? "dark" : "light");
  updateToggleIcon();
});
// billing toggle
const billingSwitch = document.getElementById("billingSwitch");
const billingLabels = document.querySelectorAll(".billing-label");
const priceAmounts = document.querySelectorAll(".price-amount");

let yearly = false;

function updatePrices() {
  priceAmounts.forEach((el) => {
    const monthly = el.getAttribute("data-monthly");
    const yearlyPrice = el.getAttribute("data-yearly");
    el.textContent = yearly ? yearlyPrice : monthly;
  });

  // move thumb
  const thumb = billingSwitch.querySelector(".billing-thumb");
  if (yearly) {
    thumb.style.transform = "translateX(20px)";
  } else {
    thumb.style.transform = "translateX(0)";
  }

  // label active state
  billingLabels.forEach((lbl) => lbl.classList.remove("active"));
  billingLabels.forEach((lbl) => {
    if (yearly && lbl.dataset.billing === "yearly") {
      lbl.classList.add("active");
    } else if (!yearly && lbl.dataset.billing === "monthly") {
      lbl.classList.add("active");
    }
  });
}

if (billingSwitch) {
  billingSwitch.addEventListener("click", () => {
    yearly = !yearly;
    updatePrices();
  });

  billingLabels.forEach((lbl) => {
    lbl.addEventListener("click", () => {
      yearly = lbl.dataset.billing === "yearly";
      updatePrices();
    });
  });

  updatePrices();
}


// mobile menu
const navBurger = document.getElementById("navBurger");
const mobileMenu = document.getElementById("mobileMenu");

navBurger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

// close mobile menu on link click
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  questionBtn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    faqItems.forEach((it) => it.classList.remove("open"));

    if (!isOpen) {
      item.classList.add("open");
    }
  });
});


// Highlight nav link based on current section
const sections = document.querySelectorAll("section[id]");
const desktopNavLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        desktopNavLinks.forEach((link) => {
          const href = link.getAttribute("href");
          link.classList.toggle("active", href === `#${id}`);
        });
      }
    });
  },
  {
    threshold: 0.5, 
  }
);

sections.forEach((section) => sectionObserver.observe(section));

// Full-page like scroll between sections (desktop only)
const scrollSections = Array.from(
    document.querySelectorAll(".scroll-section")
  );
  
  let isProgrammaticScroll = false;
  let currentSectionIndex = 0;
  
  function detectCurrentSection() {
    let bestIndex = 0;
    let bestIntersection = Number.POSITIVE_INFINITY;
  
    scrollSections.forEach((sec, idx) => {
      const rect = sec.getBoundingClientRect();
      const distanceToTop = Math.abs(rect.top);
      if (distanceToTop < bestIntersection) {
        bestIntersection = distanceToTop;
        bestIndex = idx;
      }
    });
  
    currentSectionIndex = bestIndex;
  }
  
  function scrollToSection(index) {
    if (index < 0 || index >= scrollSections.length) return;
    isProgrammaticScroll = true;
    scrollSections[index].scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  
    setTimeout(() => {
      isProgrammaticScroll = false;
    }, 700);
  }
  
  window.addEventListener("wheel", (event) => {
    if (window.innerWidth < 768) return; 
    if (isProgrammaticScroll) {
      event.preventDefault();
      return;
    }
  
    const delta = event.deltaY;
    if (Math.abs(delta) < 10) return; 
  
    detectCurrentSection();
  
    if (delta > 0 && currentSectionIndex < scrollSections.length - 1) {
      event.preventDefault();
      currentSectionIndex += 1;
      scrollToSection(currentSectionIndex);
    } else if (delta < 0 && currentSectionIndex > 0) {
      event.preventDefault();
      currentSectionIndex -= 1;
      scrollToSection(currentSectionIndex);
    }
  }, { passive: false });
  

