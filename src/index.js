import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js"
import { loadReserve } from "./reserve.js"; // New import
// Initial load
loadHome();

// Event Listeners for Nav
document.getElementById("home-btn").addEventListener("click", loadHome);
document.getElementById("menu-btn").addEventListener("click", loadMenu);
document.getElementById("about-btn").addEventListener("click", loadAbout)
document.querySelector(".reserve-btn").addEventListener("click", loadReserve);