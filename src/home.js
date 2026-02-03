// src/home.js
import restImage from "./assets/images/restaurant.jpg"; // Adjust path as needed

export function loadHome() {
  const content = document.getElementById("content");
  content.innerHTML = ""; // Clear existing content

  // Create Hero Section
  const hero = document.createElement("div");
  hero.classList.add("hero");

  const title = document.createElement("h1");
  title.textContent = "Welcome to The Golden Fork";

  const description = document.createElement("p");
  description.textContent = "Experience the finest farm-to-table dining in the heart of the city. Crafted with passion, served with love.";

  const image = document.createElement("img");
  image.src = restImage;
  image.alt = "Beautiful Restaurant Interior";
  image.classList.add("hero-image");

  hero.appendChild(title);
  hero.appendChild(description);
  hero.appendChild(image);
  content.appendChild(hero);
}