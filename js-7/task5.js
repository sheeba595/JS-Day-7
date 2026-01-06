let cart = [];

function addItem() {
    let name = document.getElementById("itemName").value;
    let price = Number(document.getElementById("itemPrice").value);
    if (name !== "" && price > 0) {
        cart.push({name, price});
        document.getElementById("itemName").value = "";
        document.getElementById("itemPrice").value = "";
        showCart();
    }
}

function removeItem(index) {
    cart.splice(index, 1);
    showCart();
}

function showCart() {
    let list = document.getElementById("cartList");
    list.innerHTML = "";
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        let li = document.createElement("li");
        li.textContent = cart[i].name + " - $" + cart[i].price;
        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = (function(index) {
            return function() {
                removeItem(index);
            }
        })(i);
        li.appendChild(removeBtn);
        list.appendChild(li);
        total += cart[i].price;
    }
    document.getElementById("totalPrice").textContent = total;
}
