// productlist.js - Hent produkter fra API og vis dem dynamisk

// Find category i URL'en
const category = new URLSearchParams(window.location.search).get("category");

// Endpoint med category parameter
const endpoint = `https://kea-alt-del.dk/t7/api/products?category=${category}`;

// Container til produkter
const listContainer = document.querySelector("#productlist-container");

// Skriv category i overskriften
document.querySelector("h1").textContent = category.toUpperCase();

function getData() {
  fetch(endpoint)
    .then((response) => response.json())
    .then(showProducts);
}

function showProducts(products) {
  let markup = "";
  products.forEach((product) => {
    // Beregn ny pris hvis der er rabat
    let priceText = "";
    let discountText = "";

    if (product.discount) {
      const newPrice = Math.round(
        product.price - (product.price * product.discount) / 100,
      );
      priceText = `<span style="color: #d84d4d">${newPrice},- DKK</span> <span style="text-decoration: line-through; color: #777">${product.price},- DKK</span>`;
      discountText = `<span class="badge right" style="background: #e31b23; color: #fff; border: none">-${product.discount}%</span>`;
    } else {
      priceText = `${product.price},- DKK`;
    }

    // Tjek om udsolgt
    const soldoutClass = product.soldout ? "soldout" : "";
    const soldoutBadge = product.soldout
      ? `<span class="badge" style="background: #e7cdcd; color: #fff; border: none">UDSOLGT</span>`
      : "";

    markup += `
      <article class="p-card ${soldoutClass}">
        ${soldoutBadge}
        ${discountText}
        <a href="productdetails.html?id=${product.id}">
          <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="${product.name}" />
          <div class="p-info">
            <p>${product.brand}</p>
            <h2>${product.name}</h2>
            <p class="price">${priceText}</p>
          </div>
        </a>
      </article>
    `;
  });

  listContainer.innerHTML = markup;
}

getData();
