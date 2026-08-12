
let cart = JSON.parse(localStorage.getItem("watchCart")) || [];


function saveCart() {
    localStorage.setItem("watchCart", JSON.stringify(cart));
}





function addToCart(product) {

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    saveCart();

    updateCartCount();

    alert("Product added to cart 🛒");
}




function removeItem(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    saveCart();

    renderCart();

    updateCartCount();
}




function increaseQuantity(id) {

    const product = cart.find(
        item => item.id === id
    );

    if (!product) return;

    product.quantity++;

    saveCart();

    renderCart();

    updateCartCount();
}




function decreaseQuantity(id) {

    const product = cart.find(
        item => item.id === id
    );

    if (!product) return;

    if (product.quantity > 1) {

        product.quantity--;

    } else {

        cart = cart.filter(
            item => item.id !== id
        );

    }

    saveCart();

    renderCart();

    updateCartCount();
}




function updateCartCount() {

    const countElements =
        document.querySelectorAll(".cart-count");

    let count = 0;

    cart.forEach(item => {

        count += item.quantity;

    });

    countElements.forEach(element => {

        element.textContent = count;

    });
}




function formatPrice(price) {

    return "$ " + Number(price).toLocaleString();

}




function setupProducts() {

    const cards =
        document.querySelectorAll(".card1");


    cards.forEach((card, index) => {

        const image =
            card.querySelector(".img");

        const name =
            card.querySelector("h2");

        const price =
            card.querySelector("p");

        const button =
            card.querySelector(".btn9");


        if (
            !image ||
            !name ||
            !price ||
            !button
        ) {

            return;

        }


        // Product information

        const imagePath =
            image.getAttribute("src");

        const productName =
            name.textContent.trim();


   

        const productPrice =
            Number(
                price.textContent
                    .replace("$", "")
                    .replace(/,/g, "")
                    .trim()
            );


        const product = {

            id: imagePath,

            name: productName,

            price: productPrice,

            image: imagePath

        };



        button.addEventListener(
            "click",
            function () {

                addToCart(product);

            }
        );

    });

}




function renderCart() {

    const container =
        document.getElementById("cartItems");

    const subtotalElement =
        document.getElementById("subtotal");


    // If not cart page

    if (!container) {

        return;

    }


    container.innerHTML = "";


    // Empty cart

    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h2>Your Cart Is Empty</h2>

                <p>Add some products to your cart.</p>

                <a href="shop.html">
                    Continue Shopping
                </a>

            </div>

        `;


        if (subtotalElement) {

            subtotalElement.textContent =
                "$ 0";

        }

        return;

    }


    let subtotal = 0;




    cart.forEach(item => {

        const itemTotal =
            item.price * item.quantity;


        subtotal += itemTotal;


        const cartItem =
            document.createElement("div");


        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <div class="product">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div>

                    <h3>
                        ${item.name}
                    </h3>

                </div>

            </div>


            <div class="price">

                ${formatPrice(item.price)}

            </div>


            <div class="quantity">

                <div class="qty-box">

                    <div class="number">

                        ${item.quantity}

                    </div>


                    <div class="buttons">

                        <button
                            class="qty-btn"
                            onclick="increaseQuantity('${item.id}')"
                        >
                            +
                        </button>


                        <button
                            class="qty-btn"
                            onclick="decreaseQuantity('${item.id}')"
                        >
                            −
                        </button>

                    </div>

                </div>

            </div>


            <div class="total">

                ${formatPrice(itemTotal)}

                <button
                    class="remove-btn"
                    onclick="removeItem('${item.id}')"
                >
                    Remove
                </button>

            </div>

        `;


        container.appendChild(cartItem);

    });




    if (subtotalElement) {

        subtotalElement.textContent =
            formatPrice(subtotal);

    }

}




function clearCart() {

    cart = [];

    saveCart();

    renderCart();

    updateCartCount();
}

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    alert(
        "Checkout system will be added soon 🚀"
    );
}


document.addEventListener(
    "DOMContentLoaded",
    function () {

        setupProducts();

        updateCartCount();

        renderCart();

    }
);