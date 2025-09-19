const container = document.getElementById("cards-container");
const buttons = document.querySelectorAll(".time-options button");

let data = [];
let currentView = "daily";

async function loadData() {
  const res = await fetch("data.json");
  data = await res.json();
  renderCards();
}

function renderCards() {
  container.innerHTML = "";
  data.forEach(activity => {
    const { title, timeframes } = activity;
    const current = timeframes[currentView].current;
    const previous = timeframes[currentView].previous;

    let prevLabel =
      currentView === "daily"
        ? "Yesterday"
        : currentView === "weekly"
        ? "Last Week"
        : "Last Month";

    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-header" style="background: var(--${title.toLowerCase().replace(" ", "")});"></div>
      <div class="card-content">
        <h2>${title}</h2>
        <p class="hours">${current}hrs</p>
        <p class="previous">${prevLabel} - ${previous}hrs</p>
      </div>
    `;
    container.appendChild(card);
  });
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentView = btn.dataset.time;
    renderCards();
  });
});

loadData();
