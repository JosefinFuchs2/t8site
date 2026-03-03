// productlist.js - Hent produkter fra API og vis dem dynamisk

const category = new URLSearchParams(window.location.search).get("category");

// Hvis der ikke er valgt kategori, vis alle produkter
const endpoint = category
  ? `https://kea-alt-del.dk/t7/api/products?category=${encodeURIComponent(
      category,
    )}`
  : "https://kea-alt-del.dk/t7/api/products";

const listContainer = document.querySelector("#productlist-container");

// Opdater overskrift + breadcrumb
const titleEl = document.querySelector("#category-title");
const breadcrumbEl = document.querySelector("#breadcrumb-category");

if (category) {
  titleEl.textContent = category.toUpperCase();
  breadcrumbEl.textContent = category.toUpperCase();
  document.title = category;
} else {
  titleEl.textContent = "PRODUCTS";
  breadcrumbEl.textContent = "Products";
  document.title = "Products";
}

function getData() {
  fetch(endpoint)
    .then((response) => response.json())
    .then(showProducts)
    .catch((err) => {
      console.error(err);
      listContainer.innerHTML = "<p>Kunne ikke hente produkter.</p>";
    });
}

function showProducts(products) {
  let markup = "";

  products.forEach((product) => {
    // pris + rabat
    let priceText = "";
    let discountBadge = "";

    if (product.discount) {
      const newPrice = Math.round(
        product.price - (product.price * product.discount) / 100,
      );
      priceText = `<span style="color:#d84d4d">${newPrice},- Kr.</span> <span style="text-decoration:line-through; color:#777">${product.price},- Kr.</span>`;
      discountBadge = `<span class="badge right" style="background:#e31b23; color:#fff; border:none">-${product.discount}%</span>`;
    } else {
      priceText = `${product.price},- Kr.`;
    }

    // udsolgt
    const soldoutClass = product.soldout ? "soldout" : "";
    const soldoutBadge = product.soldout
      ? `<span class="badge" style="background:#e7cdcd; color:#fff; border:none">UDSOLGT</span>`
      : "";

    markup += `
      <article class="p-card ${soldoutClass}">
        ${soldoutBadge}
        ${discountBadge}

        <a href="productdetails.html?id=${product.id}&category=${encodeURIComponent(
          product.category,
        )}">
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
