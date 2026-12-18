/* Developer: Ashton Scruggs
Project: BarberShop Website 
Goal: To create a functioning website with interactive behaviors and dynamic abilities 
*/

// ----- DOM Elements -----
const yearEl = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const ctaBtn = document.getElementById("ctaBtn");
const callBtn = document.getElementById("callBtn");
const phoneLink = document.getElementById("phoneLink");
const heading = document.getElementById("heroHeading");
const featureGrid = document.getElementById("featureGrid");

// ----- Services Data (Array of Objects) -----
// Purpose: Keep the service information separate from the HTML structure
// Logic: Each object represents one service. The renderer reads its title, text, aand image.
const services = [
  {
    title: "Classic Haircut",
    text: "Timeless cuts with modern precision tailored to your style.",
    image: "assets/images/feature-1.jpg",
  },
  {
    title: "Beard Trim",
    text: "Shape and line-up your beard doe a clean, sharp finish.",
    image: "assets/images/feature-2.jpg",
  },
  {
    title: "Straight Razor Shave",
    text: "Hot towel treatment with a smooth traditional shave.",
    image: "assets/images/feature-3.jpg",
  },
];

// ----- Helpers / Functions -----
// Update footer year automatically without requiring annual manual edit.
// Date gets the the current date; getFullYear returns its four-digit year
const setCurrentYear = () => {
  const now = new Date();
  yearEl.textContent = now.getFullYear();
};

// Tracks open/close status of mobile menu using Boolean.
let isMenuOpen = false;

// Toggle mobile menu status between open and closed status
const toggleMobileMenu = () => {
  if (!mobileMenu) return; // If not on mobile, skip following code

  if (isMenuOpen === false) {
    mobileMenu.classList.add("is-open");
    isMenuOpen = true;
  } else {
    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;
  }
};

// Close mobile menu (used when a navigation link is selected)
const closeMobileMenu = () => {
  if (!mobileMenu) return; // If not on mobile, skip the following code

  mobileMenu.classList.remove("is-open");
  isMenuOpen = false;
};

// Provides resuable function to change main hero heading
const updateHeadingText = (newText) => {
  if (!heading) return;
  heading.textContent = newText;
};

// ----- Event Listeners -----
// 1) Set year on page load
setCurrentYear();

// 2) Hamburger menu toggle (mobile menu toggles open on click)
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    toggleMobileMenu();
  });
}
// 3) Close mobile menu when a mobile link is clicked (event delegation)
if (mobileMenu) {
  mobileMenu.addEventListener("click", (event) => {
    // If they clicked an <a> inside the menu, close it
    if (event.target.tagName === "A") {
      closeMobileMenu();
    }
  });
}
// 4) CTA Button: “Book Now” (placeholder behavior)
if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    updateHeadingText("Booking coming next — great choice!");
  });
}
// 5) Call Button: Shows the phoen number in the footer when user clicks "Call Us"
if (callBtn) {
  callBtn.addEventListener("click", () => {
    // If you later set phoneLink href to tel:, this will work perfectly.
    // For now, this is a beginner-friendly placeholder.
    if (phoneLink) {
      updateHeadingText("Call us at " + phoneLink.textContent);
    } else {
      updateHeadingText("Call feature coming next!");
    }
  });
}

// ----- Render Features using foreEach -----
// Builds the service cards from the service array and adds them to the web page
const renderFeatures = () => {
  if (!featureGrid) return;

  //Clear the container first so calling this function again doesn't duplicate cards
  featureGrid.innerHTML = "";

  services.forEach((service) => {
    const card = document.createElement("article");
    card.classList.add("feature-card");

    // Inserts current service object's values into the card markup
    card.innerHTML = `
    <img src="${service.image}" alt="${service.title}" class="feature-img" />
    <h3 class="feature-title">${service.title}</h3>
    <p class="feature-text">${service.text}</p>
    `;

    featureGrid.appendChild(card);
  });
};

// Render service cards when script runs
renderFeatures();
