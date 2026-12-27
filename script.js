const products = [
    {
        name: "Espresso",
        category: "hot",
        price: 80,
        description: "Yoğun aromalı, özenle çekilmiş espresso.",
        image: "espresso.jpg"
    },
    {
        name: "Americano",
        category: "hot",
        price: 100,
        description: "Espresso ve sıcak suyun dengeli buluşması.",
        image: "americano.jpg"
    },
    {
        name: "Caffè Latte",
        category: "hot",
        price: 130,
        description: "Espresso ve kadifemsi sıcak süt.",
        image: "latte.jpg"
    },
    {
        name: "Cappuccino",
        category: "hot",
        price: 130,
        description: "Yoğun espresso ve yumuşak süt köpüğü.",
        image: "cappuccino.jpg"
    },
    {
        name: "Filtre Kahve",
        category: "hot",
        price: 95,
        description: "Günün özel çekirdeklerinden taze demlenmiş.",
        image: "filter-coffee.jpg"
    },
    {
        name: "Mocha",
        category: "hot",
        price: 150,
        description: "Espresso, süt ve çikolatanın eşsiz uyumu.",
        image: "mocha.jpg"
    },
    {
        name: "Iced Latte",
        category: "cold",
        price: 150,
        description: "Soğuk süt, espresso ve buz.",
        image: "iced-latte.jpg"
    },
    {
        name: "Cold Brew",
        category: "cold",
        price: 140,
        description: "Uzun süre soğuk demlenmiş ferah kahve.",
        image: "cold-brew.jpg"
    },
    {
        name: "Iced Americano",
        category: "cold",
        price: 120,
        description: "Espresso, soğuk su ve buz.",
        image: "iced-americano.jpg"
    },
    {
        name: "Limonata",
        category: "cold",
        price: 110,
        description: "Taze limonlarla hazırlanmış ev yapımı limonata.",
        image: "lemonade.jpg"
    },
    {
        name: "San Sebastian Cheesecake",
        category: "dessert",
        price: 180,
        description: "Karamelize dış yüzey ve yumuşacık krema.",
        image: "cheesecake.jpg"
    },
    {
        name: "Brownie",
        category: "dessert",
        price: 150,
        description: "Yoğun çikolatalı, yumuşak brownie.",
        image: "brownie.jpg"
    },
    {
        name: "Tiramisu",
        category: "dessert",
        price: 170,
        description: "Kahve aromalı İtalyan klasiği.",
        image: "tiramisu.jpg"
    },
    {
        name: "Çikolatalı Kruvasan",
        category: "food",
        price: 130,
        description: "Kat kat çıtır hamur ve çikolata.",
        image: "croissant.jpg"
    },
    {
        name: "Tavuklu Sandviç",
        category: "food",
        price: 190,
        description: "Izgara tavuk, yeşillik ve özel sos.",
        image: "sandwich.jpg"
    }
];

const menuGrid = document.getElementById("menu-grid");
const categories = document.querySelectorAll(".category");
const emptyMessage = document.getElementById("empty-message");

function renderProducts(category = "all") {
    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    menuGrid.innerHTML = "";

    emptyMessage.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(product => {
        const card = document.createElement("article");

        card.className = "menu-card";

        card.innerHTML = `
            <img
                src="images/${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.onerror=null; this.src='images/placeholder.jpg'"
            >

            <div class="menu-card-content">
                <div class="menu-card-top">
                    <h3>${product.name}</h3>
                    <span class="menu-price">
                        ${product.price} ₺
                    </span>
                </div>

                <p>${product.description}</p>
            </div>
        `;

        menuGrid.appendChild(card);
    });
}

categories.forEach(button => {
    button.addEventListener("click", () => {
        categories.forEach(category => {
            category.classList.remove("active");
        });

        button.classList.add("active");

        renderProducts(button.dataset.category);
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

renderProducts();