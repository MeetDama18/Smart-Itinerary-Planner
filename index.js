const destinations = [
  {
    name: "Goa",
    type: "Adventure",
    budget: "Medium",
    days: 3,
    cost: 12000,
    itinerary: [
      "Day 1: Beach + Fort Aguada",
      "Day 2: Water sports + Baga nightlife",
      "Day 3: Local market + Cruise"
    ]
  },
  {
    name: "Varanasi",
    type: "Spiritual",
    budget: "Low",
    days: 2,
    cost: 6000,
    itinerary: [
      "Day 1: Ganga Aarti + Temple visit",
      "Day 2: Boat ride + Local streets"
    ]
  },
  {
    name: "Manali",
    type: "Nature",
    budget: "Medium",
    days: 4,
    cost: 10000,
    itinerary: [
      "Day 1: Mall Road",
      "Day 2: Solang Valley",
      "Day 3: Rohtang Pass",
      "Day 4: Cafes + Return"
    ]
  }
];

function generatePlan() {
  const interest = document.getElementById("interest").value;
  const budget = document.getElementById("budget").value;
  const days = parseInt(document.getElementById("days").value);

  const resultDiv = document.getElementById("result");
  const nameEl = document.getElementById("destinationName");
  const costEl = document.getElementById("estimatedCost");
  const listEl = document.getElementById("itineraryList");

  const match = destinations.find(d =>
    d.type === interest &&
    d.budget === budget &&
    d.days <= days
  );

  if (match) {
    nameEl.textContent = match.name + " Travel Plan";
    costEl.textContent = "Estimated Cost: ₹" + match.cost;
    listEl.innerHTML = "";

    match.itinerary.forEach(day => {
      const li = document.createElement("li");
      li.textContent = day;
      listEl.appendChild(li);
    });

    resultDiv.classList.remove("hidden");
  } else {
    nameEl.textContent = "No matching itinerary found";
    costEl.textContent = "Try different preferences.";
    listEl.innerHTML = "";
    resultDiv.classList.remove("hidden");
  }
}
