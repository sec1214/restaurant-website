// src/menu.js
import ramenImg from "./assets/images/ramen.jpg";
import burgerImg from "./assets/images/burger.jpg";
import pizzaImg from "./assets/images/pizza.jpg";

export function loadMenu() {
  const content = document.getElementById("content");
  content.innerHTML = ""; // Clear the stage

  const sectionTitle = document.createElement("h2");
  sectionTitle.textContent = "Our Specialties";
  sectionTitle.className = "menu-title";

  const menuGrid = document.createElement("div");
  menuGrid.className = "menu-grid";

  const items = [
    {
      name: "Tonkotsu Ramen",
      price: "$16",
      image: ramenImg,
      desc: "24-hour pork bone broth, chashu pork, and handmade noodles."
    },
    {
      name: "The Signature Burger",
      price: "$14",
      image: burgerImg,
      desc: "Wagyu beef, aged cheddar, and brioche bun with truffle fries."
    },
    {
      name: "Neapolitan Pizza",
      price: "$18",
      image: pizzaImg,
      desc: "San Marzano tomatoes, fresh mozzarella, and basil."
    }
  ];

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-card";

    card.innerHTML = `
      <div class="card-image-wrapper">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="card-info">
        <div class="card-header">
          <h3>${item.name}</h3>
          <span class="price">${item.price}</span>
        </div>
        <p>${item.desc}</p>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  content.appendChild(sectionTitle);
  content.appendChild(menuGrid);
}