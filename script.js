"use strict";

const slides = [
  {
    title: "Discover innovative ways to decorate",
    description:
      "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
    desktopImage: "./images/desktop-image-hero-1.jpg",
    mobileImage: "./images/mobile-image-hero-1.jpg",
    alt: "White chairs and a table with a small bonsai tree",
  },
  {
    title: "We are available all across the globe",
    description:
      "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we're in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
    desktopImage: "./images/desktop-image-hero-2.jpg",
    mobileImage: "./images/mobile-image-hero-2.jpg",
    alt: "Three chairs in muted yellow, sage, and blush colors",
  },
  {
    title: "Manufactured with the best materials",
    description:
      "Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.",
    desktopImage: "./images/desktop-image-hero-3.jpg",
    mobileImage: "./images/mobile-image-hero-3.jpg",
    alt: "Black folding chair photographed against a dark background",
  },
];

const body = document.body;
const menuButton = document.querySelector(".menu-toggle");
const menuIcon = document.querySelector(".menu-toggle__icon");
const navigation = document.querySelector("#primary-navigation");
const pageScrim = document.querySelector(".page-scrim");

const heroTitle = document.querySelector("#hero-title");
const heroDescription = document.querySelector("#hero-description");
const heroImage = document.querySelector("#hero-image");
const heroMobileSource = document.querySelector("#hero-mobile-source");
const sliderStatus = document.querySelector("#slider-status");
const sliderButtons = document.querySelectorAll(".slider-btn");
const navigationLinks = [...navigation.querySelectorAll("a")];

let currentSlideIndex = 0;

function renderSlide(index) {
  const slide = slides[index];

  heroTitle.textContent = slide.title;
  heroDescription.textContent = slide.description;
  heroImage.src = slide.desktopImage;
  heroImage.alt = slide.alt;
  heroMobileSource.srcset = slide.mobileImage;
  sliderStatus.textContent = `Slide ${index + 1} of ${slides.length}: ${slide.title}`;
}

function goToNextSlide() {
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  renderSlide(currentSlideIndex);
}

function goToPreviousSlide() {
  currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
  renderSlide(currentSlideIndex);
}

function handleSliderClick(event) {
  const direction = event.currentTarget.dataset.direction;

  if (direction === "next") {
    goToNextSlide();
    return;
  }

  goToPreviousSlide();
}

function handleSliderKeydown(event) {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    goToNextSlide();
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToPreviousSlide();
  }
}

function openMenu() {
  body.classList.add("menu-open");
  navigation.dataset.visible = "true";
  pageScrim.hidden = false;

  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close navigation menu");
  menuIcon.src = "./images/icon-close.svg";
}

function closeMenu({ restoreFocus = false } = {}) {
  const wasOpen = menuButton.getAttribute("aria-expanded") === "true";

  body.classList.remove("menu-open");
  navigation.dataset.visible = "false";
  pageScrim.hidden = true;

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  menuIcon.src = "./images/icon-hamburger.svg";

  if (wasOpen && restoreFocus) {
    menuButton.focus();
  }
}

function toggleMenu() {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closeMenu({ restoreFocus: true });
    return;
  }

  openMenu();
}

function handleEscapeKey(event) {
  if (event.key === "Escape" && body.classList.contains("menu-open")) {
    closeMenu({ restoreFocus: true });
  }
}

function trapMenuFocus(event) {
  if (event.key !== "Tab" || !body.classList.contains("menu-open")) {
    return;
  }

  const focusableElements = [menuButton, ...navigationLinks];
  const firstElement = focusableElements[0];
  const lastElement = focusableElements.at(-1);

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

function closeMenuOnLargeScreen(event) {
  if (event.matches) {
    closeMenu();
  }
}

sliderButtons.forEach((button) => {
  button.addEventListener("click", handleSliderClick);
  button.addEventListener("keydown", handleSliderKeydown);
});

menuButton.addEventListener("click", toggleMenu);
pageScrim.addEventListener("click", () => closeMenu({ restoreFocus: true }));
document.addEventListener("keydown", handleEscapeKey);
document.addEventListener("keydown", trapMenuFocus);

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

const desktopMediaQuery = window.matchMedia("(min-width: 48rem)");
desktopMediaQuery.addEventListener("change", closeMenuOnLargeScreen);

navigation.dataset.visible = "false";
renderSlide(currentSlideIndex);

slides.slice(1).forEach(({ desktopImage, mobileImage }) => {
  [desktopImage, mobileImage].forEach((source) => {
    const image = new Image();
    image.src = source;
  });
});
