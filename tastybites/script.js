let menuItems = []; // menu items array

document.addEventListener('DOMContentLoaded', function(){

    fetch("data/menu.json")
        .then(function(response) {
            return response.json()
        })
        .then(function(data) {
            menuItems = data;
            renderMenu(menuItems);
        });

    document.getElementById("searchInput").addEventListener("input", filterAndSearch);
    
    document.getElementById("categoryFilter").addEventListener("change", filterAndSearch);
});


function renderMenu(items) {
  const container = document.getElementById("menu-area");
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = "<p class='no-items'>No menu items found.</p>";
    return;
  }

  items.forEach(function(item){
    const card = document.createElement("div");
    card.className = "menu-item";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" width="100" />
      <h3>${item.name}</h3>
      <p class="category">${item.category}</p>
      <p class="price">${formatPrice(item.price)}</p>
    `;
    container.appendChild(card);
  });
}


function filterAndSearch() {
  const searchText = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;

  const filtered = menuItems.filter(function(item){
    const matchesSearch = item.name.toLowerCase().includes(searchText);
    const matchesCategory = category === "All" || item.category === category;
    return matchesSearch && matchesCategory;
  });

  renderMenu(filtered);
}

function formatPrice(price) {
  return `${price.toLocaleString("fr-CM")} FCFA`;
}