function searchMedicine() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const title = product.querySelector("h3").textContent.toLowerCase();
    const description = product.querySelector("p").textContent.toLowerCase();

    if (title.includes(input) || description.includes(input)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}
