const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const categoryFromUrl = params.get("category");

if (!productId) {
  document.body.innerHTML = "<p>Mangler produkt-id i URL.</p>";
} else {
  const endpoint = `https://kea-alt-del.dk/t7/api/products/${productId}`;

  fetch(endpoint)
    .then((res) => res.json())
    .then(showProduct)
    .catch((err) => {
      console.error(err);
      document.body.innerHTML = "<p>Kunne ikke hente produkt.</p>";
    });
}

function showProduct(product) {
  const img = document.querySelector("#product-image");
  img.src = `https://kea-alt-del.dk/t7/images/webp/1000/${product.id}.webp`;
  img.alt = product.name;

  // ✅ Brand + navn vises korrekt
  document.querySelector("#product-brand").textContent = product.brand;
  document.querySelector("#product-name").textContent = product.name;

  // Pris
  const priceEl = document.querySelector("#product-price");
  if (product.discount) {
    const newPrice = Math.round(
      product.price - (product.price * product.discount) / 100,
    );
    priceEl.innerHTML = `<span style="color:#d84d4d">${newPrice},- DKK</span> 
    <span style="text-decoration:line-through; color:#777">${product.price},- DKK</span>`;
  } else {
    priceEl.textContent = `${product.price},- DKK`;
  }

  // Lagerstatus
  const stock = document.querySelector("#stock-status");
  if (product.soldout) {
    stock.textContent = "Udsolgt";
    stock.style.color = "#e31b23";
  } else {
    stock.textContent = "På lager";
    stock.style.color = "#2a9d8f";
  }

  // Breadcrumb + tilbage-link
  const category = categoryFromUrl || product.category;

  const categoryLink = document.querySelector("#category-link");
  categoryLink.textContent = category.toUpperCase();
  categoryLink.href = `productlist.html?category=${encodeURIComponent(category)}`;

  const backLink = document.querySelector("#back-link");
  backLink.href = `productlist.html?category=${encodeURIComponent(category)}`;

  document.title = product.name;
}
