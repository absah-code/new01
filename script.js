// Select elements
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Toggle the mobile menu
toggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a user clicks a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});
// This is your list of laptops. Add new ones here!
const laptopData = [
    {
        name: "HP EliteBook 840 G11",
        price: "TSh 1,850,000",
        specs: "Intel Core i7, 16GB RAM",
        image: "images/hp-840.png"
    },
    {
        name: "HP EliteBook 845 G8",
        price: "TSh 1,200,000",
        specs: "AMD Ryzen 7, 16GB RAM",
        image: "images/hp-845.png"
    },
    {
        name: "Dell Latitude 7490",
        price: "Tsh 1,150,000",
        specs: "Core i7 8th Gen, 16GB RAM, 512GB SSD, Backlit Keyboard",
        image: "images/dell-latitude.jpg",
    }
];

// This function finds the 'laptop-container' and injects the HTML
function loadLaptops() {
    const container = document.getElementById('laptop-container');
    
    // Clear any existing content
    container.innerHTML = "";

    // Loop through each laptop in our list
    laptopData.forEach(laptop => {
        const cardHTML = `
            <div class="laptop-card">
                <img src="${laptop.image}" alt="${laptop.name}">
                <h3>${laptop.name}</h3>
                <p class="specs">${laptop.specs}</p>
                <p class="price">${laptop.price}</p>
                <button class="buy-btn">Add to Cart</button>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// Run the function when the page opens
window.onload = loadLaptops;
// Search bar filter
const searchInput = document.getElementById("laptop-search");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  const filteredLaptops = laptops.filter(laptop => {
    // Check name and specs
    return (
      laptop.name.toLowerCase().includes(query) ||
      laptop.specs.some(spec => spec.toLowerCase().includes(query))
    );
  });

  // Re-render the laptop cards
  renderLaptops(filteredLaptops);
});

// Function to render laptops (if not already)
function renderLaptops(laptopsToRender) {
  const container = document.getElementById("laptop-container");
  container.innerHTML = ""; // Clear previous cards

  laptopsToRender.forEach(laptop => {
    const card = document.createElement("div");
    card.className = "laptop-card";
    card.innerHTML = `
      <img src="${laptop.image}" alt="${laptop.name}">
      <h3>${laptop.name}</h3>
      <p class="specs">${laptop.specs.join(" | ")}</p>
      <p class="price">${laptop.price}</p>
      <button class="buy-btn">Order Now</button>
    `;
    container.appendChild(card);

    // Add modal click for this new card
    card.querySelector(".buy-btn").addEventListener("click", () => {
      openModal(laptop); // assuming you have openModal() function
    });
  });
}

// Initial render
renderLaptops(laptops);