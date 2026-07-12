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


