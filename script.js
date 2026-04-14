const form = document.getElementById("bookingForm");
const container = document.getElementById("appointments");

// Create search input dynamically (optional if not in HTML)
const searchInput = document.createElement("input");
searchInput.placeholder = "Search by name...";
searchInput.style.margin = "10px 0";
searchInput.style.width = "100%";
document.querySelector(".container").insertBefore(searchInput, container);

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

// 👉 Sort appointments by date & time
function sortAppointments() {
  appointments.sort((a, b) => {
    return new Date(a.date + " " + a.time) - new Date(b.date + " " + b.time);
  });
}

// 👉 Display appointments
function displayAppointments(filteredList = appointments) {
  container.innerHTML = "";

  if (filteredList.length === 0) {
    container.innerHTML = "<p style='text-align:center;'>No appointments found</p>";
    return;
  }

  filteredList.forEach((appt, index) => {
    const div = document.createElement("div");
    div.classList.add("appointment");

    div.innerHTML = `
      <strong>${appt.name}</strong><br>
      📅 ${appt.date} ⏰ ${appt.time}
      <span class="delete">❌</span>
    `;

    // Delete
    div.querySelector(".delete").addEventListener("click", () => {
      appointments.splice(index, 1);
      localStorage.setItem("appointments", JSON.stringify(appointments));
      displayAppointments();
    });

    container.appendChild(div);
  });
}

// 👉 Add appointment
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!name || !date || !time) {
    alert("Please fill all fields");
    return;
  }

  // 🚫 Prevent past date
  const selectedDateTime = new Date(date + " " + time);
  const now = new Date();

  if (selectedDateTime <= now) {
    alert("Please select a future date & time");
    return;
  }

  // 🚫 Prevent double booking
  const exists = appointments.some(
    (a) => a.date === date && a.time === time
  );

  if (exists) {
    alert("⚠️ This time slot is already booked!");
    return;
  }

  // Add appointment
  appointments.push({ name, date, time });

  sortAppointments();

  localStorage.setItem("appointments", JSON.stringify(appointments));

  form.reset();
  displayAppointments();
});

// 👉 Search functionality
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = appointments.filter((appt) =>
    appt.name.toLowerCase().includes(value)
  );

  displayAppointments(filtered);
});

// 👉 Initial Load
sortAppointments();
displayAppointments();