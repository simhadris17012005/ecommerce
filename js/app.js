fetch("data/products.json")
    .then(response => response.json())
    .then(products => {
        const productDiv = document.getElementById("products");

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product";

            card.innerHTML = `
        <img src="${product.image}" width="150">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      `;

            productDiv.appendChild(card);
        });
    });

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}