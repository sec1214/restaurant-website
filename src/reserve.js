// src/reserve.js
export function loadReserve() {
  const content = document.getElementById("content");
  content.innerHTML = ""; // Clear current page

  const reserveContainer = document.createElement("div");
  reserveContainer.className = "reserve-container";

  reserveContainer.innerHTML = `
    <h1 class="reserve-title">Secure Your Table</h1>
    <p class="reserve-subtitle">Join us for an unforgettable culinary journey.</p>
    
    <form id="reserve-form" class="reserve-form">
      <div class="form-group">
        <label for="name">Full Name</label>
        <input type="text" id="name" placeholder="John Doe" required>
      </div>
      
      <div class="form-row">
        <div class="form-group">
          <label for="date">Date</label>
          <input type="date" id="date" required>
        </div>
        <div class="form-group">
          <label for="time">Time</label>
          <input type="time" id="time" required>
        </div>
      </div>

      <div class="form-group">
        <label for="guests">Number of Guests</label>
        <select id="guests">
          <option value="1">1 Person</option>
          <option value="2">2 People</option>
          <option value="4">4 People</option>
          <option value="6">6+ People</option>
        </select>
      </div>

      <button type="submit" class="submit-reserve">CONFIRM RESERVATION</button>
    </form>
  `;

  content.appendChild(reserveContainer);

  // Simple feedback on submit
  const form = document.getElementById("reserve-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Reservation request sent! We will contact you shortly.");
  });
}