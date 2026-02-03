import chefImage from "./assets/images/chef.jpeg";

export function loadAbout() {
    const content = document.getElementById("content");
    content.innerHTML = ""
    
    //hero section
    const hero = document.createElement("div");
    hero.classList.add("hero");

    const title = document.createElement("h1");
    title.textContent = "About Us";
  
    const description = document.createElement("p");
    description.textContent = "Trained at the best resturaunt on the PLANET"

    const image = document.createElement("img");
    image.src = chefImage;
    image.classList.add("hero-image");

    hero.appendChild(title);
    hero.appendChild(description);
    hero.appendChild(image);
    content.appendChild(hero);

}