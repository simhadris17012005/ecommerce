const cart = JSON.parse(localStorage.getItem("cart")) || [];
const list = document.getElementById("cartItems");

cart.forEach(id => {
    const li = document.createElement("li");
    li.textContent = "Product ID: " + id;
    list.appendChild(li);
});