const category = new URLSearchParams(window.location.search).get("category");

const endpoint = category
  ? `https://kea-alt-del.dk/t7/api/products?category=${encodeURIComponent(
      category,
    )}`
  : "https://kea-alt-del.dk/t7/api/products";

const listContainer = document.querySelector("#productlist-container");
const titleEl = document.querySelector("#category-title");
const breadcrumbEl = document.querySelector("#breadcrumb-category");

let udsnit = [];

if (category) {
  titleEl.textContent = category.toUpperCase();
  breadcrumbEl.textContent = category.toUpperCase();
  document.title = category;
} else {
  titleEl.textContent = "PRODUCTS";
  breadcrumbEl.textContent = "PRODUCTS";
  document.title = "Products";
}

fetch(endpoint)
  .then((res) => res.json())
  .then((products) => {
    udsnit = products;

    showProducts(udsnit);

    document.querySelectorAll(".sortbtn").forEach((btn) => {
      btn.addEventListener("click", sortProducts);
    });
  })
  .catch((err) => {
    console.error(err);
    listContainer.innerHTML = "<p>Kunne ikke hente produkter.</p>";
  });

function getName(product) {
  return product.productdisplayname || product.name || `Produkt #${product.id}`;
}

function getBrand(product) {
  return product.brandname || product.brand || "Ukendt brand";
}

function sortProducts(event) {
  const sortBy = event.currentTarget.dataset.sort;
  const dir = event.currentTarget.dataset.dir;

  const sorted = [...udsnit];

  if (sortBy === "price") {
    if (dir === "asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else {
      sorted.sort((a, b) => b.price - a.price);
    }
  } else {
    if (dir === "asc") {
      sorted.sort((a, b) => getName(a).localeCompare(getName(b), "da"));
    } else {
      sorted.sort((a, b) => getName(b).localeCompare(getName(a), "da"));
    }
  }

  udsnit = sorted;
  showProducts(udsnit);
}

function showProducts(products) {
  let markup = "";

  products.forEach((product) => {
    const productName = getName(product);
    const brand = getBrand(product);

    let priceText = "";
    let discountBadge = "";

    if (product.discount) {
      const newPrice = Math.round(
        product.price - (product.price * product.discount) / 100,
      );

      priceText = `
        <span style="color:#d84d4d">${newPrice},- Kr.</span>
        <span style="text-decoration:line-through; color:#777">
          ${product.price},- Kr.
        </span>
      `;

      discountBadge = `
        <span class="badge right" style="background:#e31b23; color:#fff; border:none">
          -${product.discount}%
        </span>
      `;
    } else {
      priceText = `${product.price},- Kr.`;
    }

    const soldoutClass = product.soldout ? "soldout" : "";
    const soldoutBadge = product.soldout
      ? `<span class="badge" style="background:#e7cdcd; color:#111; border:none">UDSOLGT</span>`
      : "";

    markup += `
      <article class="p-card ${soldoutClass}">
        ${soldoutBadge}
        ${discountBadge}

        <a href="productdetails.html?id=${product.id}&category=${encodeURIComponent(
          product.category || category || "",
        )}">
          <img
            src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp"
            alt="${productName}"
          />
          <div class="p-info">
            <p>${brand}</p>
            <h2>${productName}</h2>
            <p class="price">${priceText}</p>
          </div>
        </a>
      </article>
    `;
  });

  listContainer.innerHTML = markup;
}
