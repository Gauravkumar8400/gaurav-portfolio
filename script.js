// Smooth scroll for nav links
function setupSmoothScroll(selector) {
  document.querySelectorAll(selector).forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      // Close mobile menu after navigation
      const nav = document.querySelector(".nav");
      if (nav) {
        nav.classList.remove("active");
      }
    });
  });
}

setupSmoothScroll(".nav__link");
// also handle any other internal anchor buttons
setupSmoothScroll("[data-scroll-to]");
// Handle back to top button
setupSmoothScroll(".btn--outline[href='#top']");

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    const expanded = nav.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
  });

  // Close menu when a link is clicked
  document.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
      nav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Theme toggle (dark / light)
const themeBtn = document.getElementById("toggle-theme-btn");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const mode = document.body.classList.contains("light") ? "Light" : "Dark";
    themeBtn.textContent = `${mode} Mode`;
  });
}

// Live time + visit count + session duration (live updates on page)
const liveTimeEl = document.getElementById("live-time");
const visitCountEl = document.getElementById("visit-count");
const sessionDurationEl = document.getElementById("session-duration");
const liveStatusEl = document.getElementById("live-status");

// Visit count using localStorage
const visitKey = "gaurav-portfolio-visit-count";
let visits = Number(localStorage.getItem(visitKey) || "0") + 1;
localStorage.setItem(visitKey, String(visits));

if (visitCountEl) {
  visitCountEl.textContent = String(visits);
}

// Update current time every second
function updateLiveTime() {
  if (!liveTimeEl) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString(undefined, {
    hour12: false,
  });
  liveTimeEl.textContent = timeStr;
}
setInterval(updateLiveTime, 1000);
updateLiveTime();

// Session duration timer
const sessionStart = Date.now();
function updateSessionDuration() {
  if (!sessionDurationEl) return;
  const diff = Date.now() - sessionStart;
  const totalSeconds = Math.floor(diff / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  sessionDurationEl.textContent = `${minutes}:${seconds}`;
}
setInterval(updateSessionDuration, 1000);
updateSessionDuration();

// Online status indicator
function updateOnlineStatus() {
  if (!liveStatusEl) return;
  if (navigator.onLine) {
    liveStatusEl.textContent = "Online";
    liveStatusEl.style.backgroundColor = "rgba(34,197,94,0.12)";
    liveStatusEl.style.borderColor = "rgba(34,197,94,0.3)";
    liveStatusEl.style.color = "#4ade80";
  } else {
    liveStatusEl.textContent = "Offline";
    liveStatusEl.style.backgroundColor = "rgba(239,68,68,0.12)";
    liveStatusEl.style.borderColor = "rgba(239,68,68,0.3)";
    liveStatusEl.style.color = "#fca5a5";
  }
}
window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);
updateOnlineStatus();


// Typed text effect (trending roles)
const typedEl = document.getElementById("typed-text");
if (typedEl) {
  const roles = [
    "Frontend Developer",
    "UI / UX Designer",
    "React Developer",
    "Web Animation Lover",
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const current = roles[roleIndex];

    if (!deleting) {
      // typing
      typedEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      // deleting
      typedEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    const speed = deleting ? 50 : 90;
    setTimeout(typeLoop, speed);
  }

  typeLoop();
}

// Reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal--visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Animate skill bars when visible
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const percent = bar.getAttribute("data-skill-percent") || "0";
        bar.style.width = percent + "%";
        skillObserver.unobserve(bar);
      }
    });
  },
  {
    threshold: 0.4,
  }
);

document.querySelectorAll(".skill-bar__fill").forEach((el) => {
  skillObserver.observe(el);
});



// Contact form handler (frontend only)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const projectType = String(formData.get("project") || "").trim();
    const budget = String(formData.get("budget") || "").trim();
    const timeline = String(formData.get("timeline") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !projectType || !budget || !timeline || !message) {
      formStatus.textContent = "Please fill in all required fields.";
      formStatus.className = "form-status form-status--error";
      return;
    }

    // Read owner email from visible contact link so it stays configurable in HTML.
    const ownerEmailLink = document.querySelector('a[href^="mailto:"]');
    const ownerEmail =
      ownerEmailLink?.getAttribute("href")?.replace("mailto:", "").trim() ||
      "gaurav@example.com";

    const subject = `New Hire Request from ${name}`;
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${projectType || "Not specified"}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      "",
      "Requirement:",
      message,
    ];
    const mailtoUrl = `mailto:${encodeURIComponent(ownerEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    formStatus.textContent =
      "Opening your email app... please send the draft to complete inquiry.";
    formStatus.className = "form-status form-status--success";

    window.location.href = mailtoUrl;
  });
}

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Show More / Show Less toggle for skills
const skillsToggleBtn = document.getElementById("skills-toggle-btn");
if (skillsToggleBtn) {
  let skillsExpanded = false;

  skillsToggleBtn.addEventListener("click", () => {
    skillsExpanded = !skillsExpanded;
    const hiddenSkills = document.querySelectorAll(".skill-card--hidden");

    hiddenSkills.forEach((card) => {
      if (skillsExpanded) {
        card.classList.add("show");
      } else {
        card.classList.remove("show");
      }
    });

    skillsToggleBtn.textContent = skillsExpanded ? "Show Less Skills" : "Show More Skills";
  });
}

// Show More / Show Less toggle for achievements
const toggleBtn = document.getElementById("achievements-toggle-btn");
if (toggleBtn) {
  let isExpanded = false;

  toggleBtn.addEventListener("click", () => {
    isExpanded = !isExpanded;
    const hiddenCards = document.querySelectorAll(".achievement-card--hidden");

    hiddenCards.forEach((card) => {
      if (isExpanded) {
        card.classList.add("show");
      } else {
        card.classList.remove("show");
      }
    });

    toggleBtn.textContent = isExpanded ? "Show Less" : "Show More";
  });
}

