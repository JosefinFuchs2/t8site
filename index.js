// index.js - viser kategorier dynamisk (match med API category-navne)

const categories = [
  "Accessories",
  "Apparel",
  "Footwear",
  "Free Items",
  "Personal Care",
  "Sporting Goods",
];

function showCategories() {
  const grid = document.querySelector("#category-grid");
  if (!grid) return;

  grid.innerHTML = categories
    .map(
      (category) => `
        <a class="index-card" href="productlist.html?category=${encodeURIComponent(
          category,
        )}">
          ${category}
        </a>
      `,
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", showCategories);
