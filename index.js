const businesses = [
  {
    id: 1,
    name: "Kings Salon",
    category: "Salon",
    location: "Ikorodu, Lagos"
  },
  {
    id: 2,
    name: "Mary Fashion House",
    category: "Fashion",
    location: "Yaba, Lagos"
  },
  {
    id: 3,
    name: "Blue Ocean Restaurant",
    category: "Restaurant",
    location: "Lekki, Lagos"
  },
  {
    id: 4,
    name: "Divine Touch Barbing Salon",
    category: "Barbershop",
    location: "Ikorodu, Lagos"
  },
  {
    id: 5,
    name: "Blessed Hands Tailoring",
    category: "Tailor",
    location: "Surulere, Lagos"
  },
  {
    id: 6,
    name: "Tasty Pot Kitchen",
    category: "Restaurant",
    location: "Yaba, Lagos"
  },
  {
    id: 7,
    name: "Glow Beauty Spa",
    category: "Beauty Spa",
    location: "Lekki, Lagos"
  },
  {
    id: 8,
    name: "Classic Auto Repairs",
    category: "Mechanic",
    location: "Ikorodu, Lagos"
  },
  {
    id: 9,
    name: "Fresh Bakes",
    category: "Bakery",
    location: "Ikeja, Lagos"
  },
  {
    id: 10,
    name: "TechFix Gadgets",
    category: "Phone Repair",
    location: "Computer Village, Ikeja"
  },
  {
    id: 11,
    name: "Elegance Fashion Hub",
    category: "Fashion",
    location: "Lekki, Lagos"
  },
  {
    id: 12,
    name: "Mama Chisom Foods",
    category: "Restaurant",
    location: "Ikorodu, Lagos"
  },
  {
    id: 13,
    name: "Royal Cuts",
    category: "Barbershop",
    location: "Ajah, Lagos"
  },
  {
    id: 14,
    name: "Sparkle Laundry",
    category: "Laundry",
    location: "Yaba, Lagos"
  },
  {
    id: 15,
    name: "Bella Hair Studio",
    category: "Salon",
    location: "Lekki, Lagos"
  },
  {
    id: 16,
    name: "Prime Fitness Gym",
    category: "Gym",
    location: "Ikeja, Lagos"
  },
  {
    id: 17,
    name: "Ocean View Hotel",
    category: "Hotel",
    location: "Victoria Island, Lagos"
  },
  {
    id: 18,
    name: "SwiftPrint Solutions",
    category: "Printing",
    location: "Yaba, Lagos"
  },
  {
    id: 19,
    name: "Green Leaf Pharmacy",
    category: "Pharmacy",
    location: "Ikorodu, Lagos"
  },
  {
    id: 20,
    name: "Golden Events Decor",
    category: "Event Planner",
    location: "Surulere, Lagos"
  }
];

const template = document.getElementById("resultCardTemplate");
const resultsList = document.getElementById("resultsList");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");



// renderBusinesses(businesses);
  function renderBusinesses(data) {
    data.forEach((business, index) => {
        const clone = template.content.cloneNode(true);
        // let index = data.indexOf(business);

        clone.querySelector(".result-icon").textContent = index +1;
        clone.querySelector(".business-name").textContent = business.name;
        clone.querySelector(".business-meta").textContent = `${business.category} - ${business.location}`;

        resultsList.appendChild(clone);
    });
  }

searchBtn.addEventListener("click", () => {
    const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredBusinesses = businesses.filter(business =>
    business.name.toLowerCase().includes(searchTerm) ||
    business.category.toLowerCase().includes(searchTerm) ||
    business.location.toLowerCase().includes(searchTerm)
  );
  resultsList.innerHTML = "";

  // if (filteredBusinesses.length === 0) {
  //   resultsList.innerHTML = "<p>No businesses found.</p>";
  // } else {
  //   renderBusinesses(filteredBusinesses);
  // }

 if (searchTerm === "") {
    resultsList.innerHTML = "<h2 style='transition: opacity 0.3s;'>Search to see results.</h2>";
  } else if (filteredBusinesses.length === 0) {
    resultsList.innerHTML = "<h2 style='transition: opacity 0.3s;'>No businesses found.</h2>";
  } else {
    renderBusinesses(filteredBusinesses);
  }

});


