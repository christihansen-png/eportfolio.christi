// sCCKszcb11RlWnO4K
// service_beautiful
// template_h4ftgzz

let isModalOpen = false;
// Dark mode: remember the visitor's choice (localStorage), like Cozy Critters does 🌙
let contrastToggle = localStorage.getItem("theme") === "dark";
document.body.classList.toggle("dark-theme", contrastToggle);

function toggleContrast() {
  contrastToggle = !contrastToggle;
  document.body.classList.toggle("dark-theme", contrastToggle);
  localStorage.setItem("theme", contrastToggle ? "dark" : "light");
}

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");
  loading.classList += " modal__overlay--visible";
  emailjs
    .sendForm(
      "service_beautiful",
      "template_h4ftgzz",
      event.target,
      "BTkhjk-8XBvZ_yBUr",
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible"); // hide the spinner so the form is usable again
      alert(
        "The email service is temporarily unavailable. Please contact me directly on code26beautifulyou@gmail.com",
      );
    });
}

function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}

// Show each project's title when the card is mostly on screen
// (only shows on phones/tablets: the CSS for .in-view is inside the 768px media query)
const projectCards = document.querySelectorAll(".project__wrapper");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("in-view", entry.isIntersecting);
    });
  },
  { threshold: 0.6 },
);

projectCards.forEach((card) => observer.observe(card));

const butterfly = document.querySelector(".butterfly");
const startSpot = document.querySelector(".title__butterfly");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function land() {
  butterfly.style.transform = "";
  butterfly.style.opacity = 1;
  butterfly.classList.add("landed");
}

function flyToCorner() {
  const start = startSpot.getBoundingClientRect();
  const w = butterfly.offsetWidth;
  const h = butterfly.offsetHeight;

  const from = {
    x: start.left + start.width / 2 - w / 2,
    y: start.top + start.height / 2 - h / 2,
  };
  const gap =
    window.innerWidth <= 480 ? 16 : window.innerWidth <= 768 ? 24 : 40;
  const gapBottom = window.innerWidth <= 480 ? 36 : gap; // phones land a little higher
  const to = {
    x: window.innerWidth - gap - w,
    y: window.innerHeight - gapBottom - h,
  };
  const swoop = { x: from.x + 200, y: from.y - 250 };

  const duration = 2500;
  let startTime = null;

  startSpot.classList.add("title__butterfly--gone");
  butterfly.style.opacity = 1;

  function step(now) {
    if (!startTime) startTime = now;
    const t = Math.min((now - startTime) / duration, 1);
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const u = 1 - e;

    const x = u * u * from.x + 2 * u * e * swoop.x + e * e * to.x;
    const y = u * u * from.y + 2 * u * e * swoop.y + e * e * to.y;

    const bob = Math.sin(t * 20) * 20 * (1 - t);
    const tilt = Math.sin(t * 8) * 20 * (1 - t);
    const size = 0.4 + 0.6 * e;

    butterfly.style.transform = `translate(${x}px, ${y + bob}px) rotate(${tilt}deg) scale(${size})`;

    if (t < 1) requestAnimationFrame(step);
    else land();
  }

  requestAnimationFrame(step);
}

const wings = new Image();
wings.src = "assets/butterfly-wings.webp";
wings
  .decode()
  .catch(() => {})
  .then(() => {
    if (calm) land();
    else setTimeout(flyToCorner, 200);
  });

let flutterTimer;
function flutter() {
  if (!butterfly.classList.contains("landed")) return;
  butterfly.classList.add("flutter");
  clearTimeout(flutterTimer);
  flutterTimer = setTimeout(() => butterfly.classList.remove("flutter"), 800);
}

document.addEventListener("mousemove", flutter);
window.addEventListener("scroll", flutter, { passive: true });

const magic = document.querySelector(".magic");
const magicObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      magic.classList.add("magic--go");
      magicObserver.disconnect();
    }
  },
  { threshold: 1, rootMargin: "0px 0px -35% 0px" },
);
magicObserver.observe(magic);

const filterButtons = document.querySelectorAll(".filter__btn");
const projects = document.querySelectorAll(".project");

function filterProjects(filter) {
  let visibleCount = 0;

  projects.forEach((project) => {
    const categories = project.dataset.category.split(" ");
    const show = filter === "all" || categories.includes(filter);

    project.classList.toggle("project--hidden", !show);
    project.style.animationDelay = `${visibleCount * 250}ms`;
    project.classList.remove("project--show");

    if (show) {
      void project.offsetWidth;
      project.classList.add("project--show");
      project.classList.toggle("project--reverse", visibleCount % 2 === 1);
      visibleCount++;
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("filter__btn--active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("filter__btn--active");
    button.setAttribute("aria-pressed", "true");
    filterProjects(button.dataset.filter);
  });
});

filterProjects("all");

const slider = document.querySelector(".testimonial__slider");

if (slider) {
  const cards = slider.querySelectorAll(".testimonial__card");
  const dotsBox = slider.querySelector(".testimonial__dots");
  let current = 0;
  let timer;

  if (cards.length < 2) slider.classList.add("testimonial__slider--single");

  cards.forEach((card, i) => {
    const dot = document.createElement("button");
    dot.className = "testimonial__dot";
    dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    dot.addEventListener("click", () => {
      showCard(i);
      restart();
    });
    dotsBox.appendChild(dot);
  });

  const dots = dotsBox.querySelectorAll(".testimonial__dot");

  function showCard(index) {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, n) => card.classList.toggle("testimonial__card--active", n === current));
    dots.forEach((dot, n) => dot.classList.toggle("testimonial__dot--active", n === current));
  }

  function restart() {
    clearInterval(timer);
    if (cards.length > 1 && !calm) {
      timer = setInterval(() => showCard(current + 1), 60000); // 1 minute, so people can finish reading
    }
  }

  slider.querySelectorAll(".testimonial__arrow").forEach((arrow) => {
    arrow.addEventListener("click", () => {
      showCard(current + Number(arrow.dataset.dir));
      restart();
    });
  });

  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", restart);

  showCard(0);
  restart();
}

// ✨ Paint sparkle trail: tiny paint dots follow the mouse
// (only on computers with a mouse, and never for "reduce motion" visitors)
const hasMouse = window.matchMedia("(pointer: fine)").matches;
const paintColors = ["var(--pink)", "var(--sage-light)", "var(--lilac)", "var(--butter)", "var(--pink-dark)"];
let lastDot = 0;

if (hasMouse && !calm) {
  document.addEventListener("mousemove", (event) => {
    const now = Date.now();
    if (now - lastDot < 35) return; // one dot every 35ms so it stays light
    lastDot = now;

    const dot = document.createElement("span");
    dot.className = "paint-dot";
    const size = 4 + Math.random() * 7; // 4px to 11px
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${event.clientX}px`;
    dot.style.top = `${event.clientY}px`;
    dot.style.background = paintColors[Math.floor(Math.random() * paintColors.length)];
    dot.style.setProperty("--drift", `${(Math.random() - 0.5) * 30}px`);

    document.body.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove()); // clean up
  });
}


// ---------- POLISH ----------

// Links with href="#" (Contact, dark mode) were jumping to the top of the page
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

// Press Escape to close the contact pop-up
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isModalOpen) toggleModal();
});

// Only play project videos while they're on screen (saves battery and data)
const projectVideos = document.querySelectorAll(".project video");

const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !calm) entry.target.play().catch(() => {});
      else entry.target.pause();
    });
  },
  { threshold: 0.25 },
);

projectVideos.forEach((video) => videoObserver.observe(video));

// Skeleton shimmer: once a mockup's picture has loaded, add .is-loaded so the shimmer stops
function markLoaded(el) {
  el.classList.add("is-loaded");
}

document.querySelectorAll(".laptop__screen video, .phone video").forEach((video) => {
  // the poster is the first thing people see, so stop the shimmer when it's ready
  const poster = new Image();
  poster.onload = () => markLoaded(video);
  poster.src = video.getAttribute("poster");
  video.addEventListener("loadeddata", () => markLoaded(video), { once: true });
  setTimeout(() => markLoaded(video), 10000); // safety net: never shimmer forever
});

document.querySelectorAll(".laptop__screen img, .phone img").forEach((img) => {
  if (img.complete && img.naturalWidth) markLoaded(img);
  else img.addEventListener("load", () => markLoaded(img), { once: true });
});
