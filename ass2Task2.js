const products = [
  { name: "Wireless Mouse", price: 799, rating: 4.3, category: "Electronics" },
  { name: "Bluetooth Headphones", price: 1999, rating: 4.5, category: "Electronics" },
  { name: "Laptop Stand", price: 1299, rating: 4.2, category: "Electronics" },
  { name: "USB-C Cable", price: 499, rating: 4.0, category: "Electronics" },
  { name: "Smart Watch", price: 3499, rating: 4.4, category: "Electronics" },

  { name: "Running Shoes", price: 2599, rating: 4.6, category: "Fashion" },
  { name: "Denim Jacket", price: 2999, rating: 4.1, category: "Fashion" },
  { name: "Cotton T-Shirt", price: 799, rating: 4.0, category: "Fashion" },
  { name: "Sneakers", price: 2199, rating: 4.3, category: "Fashion" },
  { name: "Leather Belt", price: 999, rating: 4.2, category: "Fashion" },

  { name: "Notebook", price: 199, rating: 4.1, category: "Stationery" },
  { name: "Ball Pen Pack", price: 149, rating: 4.0, category: "Stationery" },
  { name: "Desk Organizer", price: 599, rating: 4.4, category: "Stationery" },
  { name: "Sticky Notes", price: 99, rating: 3.9, category: "Stationery" },
  { name: "Highlighter Set", price: 299, rating: 4.2, category: "Stationery" },

  { name: "Water Bottle", price: 499, rating: 4.3, category: "Home" },
  { name: "Table Lamp", price: 1599, rating: 4.5, category: "Home" },
  { name: "Wall Clock", price: 1299, rating: 4.1, category: "Home" },
  { name: "Bedsheet Set", price: 1899, rating: 4.4, category: "Home" },
  { name: "Cushion Cover", price: 699, rating: 4.0, category: "Home" }
];

const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const productContainer = document.getElementById("productContainer");

function displayProducts(arr) {
  productContainer.innerHTML = "";

  arr.forEach(p => {
    productContainer.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>Price: ₹${p.price}</p>
        <p>Rating: ${p.rating}</p>
        <p>Category: ${p.category}</p>
      </div>
    `;
  });
}


const categories = ["all", ...new Set(products.map(p => p.category))];

categories.forEach(cat => {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat === "all" ? "All Categories" : cat;
  categoryFilter.appendChild(option);
});


const sortOptions = [
  { value: "", text: "Sort By" },
  { value: "price-asc", text: "Price: Low to High" },
  { value: "price-desc", text: "Price: High to Low" },
  { value: "name-asc", text: "Name: A to Z" },
  { value: "name-desc", text: "Name: Z to A" },
  { value: "rating-asc", text: "Rating: Low to High" },
  { value: "rating-desc", text: "Rating: High to Low" }
];

sortOptions.forEach(opt => {
  const option = document.createElement("option");
  option.value = opt.value;
  option.textContent = opt.text;
  sortSelect.appendChild(option);
});


function apply() {
  let arr = [...products];

  
  if (categoryFilter.value !== "all") {
    arr = arr.filter(p => p.category === categoryFilter.value);
  }


  if (sortSelect.value === "price-asc") {
    arr.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "price-desc") {
    arr.sort((a, b) => b.price - a.price);
  } else if (sortSelect.value === "name-asc") {
    arr.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortSelect.value === "name-desc") {
    arr.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortSelect.value === "rating-asc") {
    arr.sort((a, b) => a.rating - b.rating);
  } else if (sortSelect.value === "rating-desc") {
    arr.sort((a, b) => b.rating - a.rating);
  }

  displayProducts(arr);
}

categoryFilter.addEventListener("change", apply);
sortSelect.addEventListener("change", apply);

displayProducts(products);