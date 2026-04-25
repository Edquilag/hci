const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".service-card");
const fare = document.querySelector("#fare");
const mapFare = document.querySelector("#mapFare");
const mapDistance = document.querySelector("#mapDistance");
const fareNote = document.querySelector("#fareNote");
const bookButton = document.querySelector("#bookButton");
const driverCard = document.querySelector("#driverCard");
const driverName = document.querySelector("#driverName");
const driverMeta = document.querySelector("#driverMeta");
const dropoffLabel = document.querySelector("#dropoffLabel");
const dropoffInput = document.querySelector("#dropoff");
const recentButtons = document.querySelectorAll(".recent button");

let mode = "ride";
let activeBase = 62;

function estimateFare() {
  const pickupLength = document.querySelector("#pickup").value.trim().length;
  const dropoffLength = dropoffInput.value.trim().length;
  const distance = Math.max(2.1, Math.min(12.8, (pickupLength + dropoffLength) / 8));
  const multiplier = mode === "delivery" ? 0.88 : 1;
  const total = Math.round((activeBase + distance * 7) * multiplier);

  fare.textContent = `PHP ${total}`;
  mapFare.textContent = `PHP ${total}`;
  mapDistance.textContent = `${distance.toFixed(1)} km`;
}

function setMode(nextMode) {
  mode = nextMode;
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === mode));

  if (mode === "delivery") {
    dropoffLabel.textContent = "Receiver";
    dropoffInput.value = "Condo lobby, BGC";
    bookButton.textContent = "Find courier";
    fareNote.textContent = "Good for documents, food, and small parcels.";
  } else {
    dropoffLabel.textContent = "Drop-off";
    dropoffInput.value = "Bonifacio High Street";
    bookButton.textContent = "Find rider";
    fareNote.textContent = "Includes driver matching and standard city rate.";
  }

  driverCard.hidden = true;
  estimateFare();
}

function setService(card) {
  cards.forEach((item) => item.classList.remove("active"));
  card.classList.add("active");
  activeBase = Number(card.dataset.base);
  driverCard.hidden = true;
  estimateFare();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setMode(tab.dataset.mode));
});

cards.forEach((card) => {
  card.addEventListener("click", () => setService(card));
});

document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", () => {
    driverCard.hidden = true;
    estimateFare();
  });
});

bookButton.addEventListener("click", () => {
  const service = document.querySelector(".service-card.active strong").textContent;
  const riderLabel = mode === "delivery" ? "Carlo accepted the delivery" : "Juan is on the way";
  const plate = service === "Car" ? "Toyota Vios - NCD 8142" : "Honda Click - ABC 1234";

  driverName.textContent = riderLabel;
  driverMeta.textContent = `${plate} - 4.9 rating`;
  driverCard.hidden = false;
});

recentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    dropoffInput.value = button.dataset.place;
    driverCard.hidden = true;
    estimateFare();
  });
});

estimateFare();
