
const menu = [
    {
        id: 1,
        name: "Paneer Tikka Wrap",
        desc: "Spiced paneer, fresh salad & mint sauce",
        price: 129,
        cat: "meals",
        vendor_id: 1,
        img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Masala Dosa",
        desc: "Crispy dosa with sambar & chutney",
        price: 99,
        cat: "meals",
        vendor_id: 2,
        img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Veg Hakka Noodles",
        desc: "Wok-tossed noodles with crunchy vegetables",
        price: 119,
        cat: "meals",
        vendor_id: 1,
        img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Samosa",
        desc: "Crispy potato & pea filling · 2 pcs",
        price: 40,
        cat: "snacks",
        vendor_id: 3,
        img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Veg Cheese Sandwich",
        desc: "Grilled sandwich with vegetables & cheese",
        price: 89,
        cat: "snacks",
        vendor_id: 3,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAyL3iY-hArn56FNfHhpm9oJk-s_HcICOqmbYFhnow5Q&s=10"
    },
    {
        id: 6,
        name: "Cold Coffee",
        desc: "Chilled creamy coffee · less sweet",
        price: 89,
        cat: "drinks",
        vendor_id: 4,
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80"
    },

    // CHAAP EXPRESS ITEMS

    {
        id: 7,
        name: "Malai Chaap with Naan",
        desc: "Creamy and delicious malai soya chaap served with naan",
        price: 90,
        cat: "meals",
        vendor_id: 5,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSscq0QVYVE4lJpQlSAxuVDYwn9OHEG8IV-7F7MgHucwg&s=10"
    },
    {
        id: 8,
        name: "Afghani Chaap with Naan",
        desc: "Rich Afghani-style chaap served with naan",
        price: 90,
        cat: "meals",
        vendor_id: 5,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDCT8jAPm2tWc9yO1eq9RwLYC0MraRPz6BoURRRoBliw&s=10"
    },
    {
        id: 9,
        name: "Tandoori Chaap with Naan",
        desc: "Tandoori-style chaap served with naan",
        price: 90,
        cat: "meals",
        vendor_id: 5,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3ZLuJkMiU6YSmP96Y4zKNbmzKQSOlosFl3VpTi3lh8w&s=10"
    },
    {
        id: 10,
        name: "Paneer Chaap with Naan",
        desc: "Paneer chaap served with naan",
        price: 100,
        cat: "meals",
        vendor_id: 5,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv8Veu7dM2JXK833qkHvcMKo5490JTLvC9GYAaj0VOsm5RHEUmBsMkaGk&s=10"
    },
    // PUNJABI TADKA
    {
        id: 11,
        name: "Chole Bhature",
        desc: "Spicy Punjabi chole with fluffy bhature",
        price: 99,
        cat: "meals",
        vendor_id: 1,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyzLCYJdq3S2VnMBMFpM299BwUgaiSPo8IHdXcZedUcA&s=10"
    },
// PUNJABI TADKA - REPLACEMENT ITEMS

    {
        id: 12,
        name: "Aloo Paratha",
        desc: "Stuffed potato paratha served with curd and pickle",
        price: 59,
        cat: "meals",
        vendor_id: 1,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCvpv0qggAXqQp3IibbYRj9ftSp0xxEUv5wxKyMvrtnQ&s=10"
    },
    {
        id: 13,
        name: "Chole Kulche",
        desc: "Punjabi-style spicy chole with soft kulche",
        price: 69,
        cat: "meals",
        vendor_id: 1,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCVR1xlumHYOW7MAzqCkgcoCE2z0WHyW8xmx9ZSVMtCA&s=10"
    },
    {
        id: 14,
        name: "Paneer Sandwich",
        desc: "Grilled sandwich stuffed with spiced paneer",
        price: 79,
        cat: "meals",
        vendor_id: 1,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGI75mbBzqBY-eNbS_5U169cwvzCkDAWDwaJnVo-hFHFWzx1RxVJRWop4y&s=10"
    },

    // PIZZA CORNER
    {
        id: 15,
        name: "Classic Margherita Pizza",
        desc: "Mozzarella cheese, tomato sauce and basil",
        price: 119,
        cat: "meals",
        vendor_id: 4,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY5DKGceL4z6o4WeaoFs5N-oxSKcptfMtChZhhMR7Dbw&s"
    },
    {
        id: 16,
        name: "Farmhouse Pizza",
        desc: "Capsicum, onion, tomato and mushrooms",
        price: 159,
        cat: "meals",
        vendor_id: 4,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmYuQXZZHF_xY1-PRI3Tyf6hyFbNwbgrhx1j70_XyMEg&s=10"
    },
    {
        id: 17,
        name: "Paneer Tikka Pizza",
        desc: "Spicy paneer tikka, cheese and vegetables",
        price: 169,
        cat: "meals",
        vendor_id: 4,
        img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/tkiqfamghvbdmhpuo68o"
    },
    {
        id: 18,
        name: "Cheesy Corn Pizza",
        desc: "Sweet corn with melted mozzarella cheese",
        price: 149,
        cat: "meals",
        vendor_id: 4,
        img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/12/26/c89d42b7-ad1a-421d-8cca-d6d5edac2960_bae0edad-b86a-48d2-b7ba-008f74895a58.png_compressed"
    },
    // SOUTH INDIAN HUB

    {
        id: 19,
        name: "Idli Sambar",
        desc: "Soft steamed idlis with sambar and coconut chutney",
        price: 69,
        cat: "meals",
        vendor_id: 2,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL8ihMfyoPRd7aHVmW6wyfq1dzCUIa6yFIXB4PCmCcyg&s=10"
    },
    {
        id: 20,
        name: "Poori with Potato Masala",
        desc: "Golden fluffy pooris served with spiced potato curry",
        price: 89,
        cat: "meals",
        vendor_id: 2,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdLue_TufyMj3oFlh9eQ4qRkyum-xdhYyG9Gpg_A2E6Q&s=10"
    },
    {
        id: 21,
        name: "Rava Idli",
        desc: "Soft semolina idlis served with chutney and sambar",
        price: 79,
        cat: "meals",
        vendor_id: 2,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwc9TcOvwwn2wBindSjieYqMwSgIBygrUQ9-Dsm9Fg1g&s=10"
    },
    {
        id: 22,
        name: "Medu Vada",
        desc: "Crispy lentil vada served with coconut chutney",
        price: 69,
        cat: "meals",
        vendor_id: 2,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8_lJQu3SOfLGKwBaRc1bO19aSdzAIbr6ixOUwQb8Cw&s=10"
    },
    {
        id: 23,
        name: "Onion Uttapam",
        desc: "Thick rice and lentil pancake topped with onion",
        price: 89,
        cat: "meals",
        vendor_id: 2,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX2PS4Eyzk4hRh0ZN4LfUppYzbQKXEuysaVRsI2FHr_A&s=10"
    },
    {
        id: 24,
        name: "Ven Pongal",
        desc: "Rice and lentils cooked with pepper, cumin and ghee",
        price: 89,
        cat: "meals",
        vendor_id: 2,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmYPtevy-IjcwseexKIIqsZSU-a7rkKuKxA_4_r8OHwg&s=10"
    },
    {
        id: 25,
        name: "Punugulu",
        desc: "Crispy Andhra-style rice and lentil fritters served with chutney",
        price: 69,
        cat: "meals",
        vendor_id: 2,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6JvZ__tHQKxQE2LyBMFmbpzdjcqpGYkxvpY6l9KVuVQ&s=10"
    },
        // SHARMA SNACKS - NEW ITEMS

    {
        id: 27,
        name: "Bread Pakora",
        desc: "Crispy bread stuffed with spiced potato filling",
        price: 30,
        cat: "snacks",
        vendor_id: 3,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHRnb_0nsw6XqF3C20jHkroKi2oYfb-0Iqtr3towTUKg&s=10"
    },
    {
        id: 28,
        name: "French Fries",
        desc: "Golden crispy fries served with tomato ketchup",
        price: 60,
        cat: "snacks",
        vendor_id: 3,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwn16qcQVv_D668Gzq1YGyWJQUfDeXGIxj0keiKgiSww&s=10"
    },
    {
        id: 29,
        name: "Veg Spring Roll",
        desc: "Crispy rolls stuffed with seasoned vegetables",
        price: 50,
        cat: "snacks",
        vendor_id: 3,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8tMZ0ANZhq1_A6T6Jpt14_xx0b8bp6-EGoDEVQFmZvQ&s=10"
    },
    {
        id: 30,
        name: "Paneer Bread Roll",
        desc: "Crunchy bread rolls filled with spicy paneer",
        price: 50,
        cat: "snacks",
        vendor_id: 3,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbUs4rXkPOM7QEO4LDTJzvFMb0X9qT2aV5oNBWMYIH0w&s=10"
    },
    {
        id: 31,
        name: "Veg Momos",
        desc: "Steamed vegetable momos served with spicy chutney",
        price: 60,
        cat: "snacks",
        vendor_id: 3,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVWooeHBZTuM3hvUBBPEIHpST9cVogmNU5q7voHZAxDA&s=10"
    },
    {
        id: 32,
        name: "Chilli Potato",
        desc: "Crispy potato fingers tossed in spicy chilli sauce",
        price: 70,
        cat: "snacks",
        vendor_id: 3,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwDLshSe0VPw_vJFew2HYiYRzhXdv0iLg__F3ogSnynQ&s=10"
    },
];


const vendorNames = {
    1: "Punjabi Tadka",
    2: "South Indian Hub",
    3: "Sharma Snacks",
    4: "Pizza Corner",
    5: "Chaap Express"
};

let cart = JSON.parse(localStorage.getItem("campusbite-cart") || "[]");

const grid = document.getElementById("menuGrid");


// ===============================
// AUTH (Google login via Supabase)
// ===============================

let currentUser = null;

const googleIconSVG = `
<svg class="google-icon" viewBox="0 0 48 48" width="18" height="18">
<path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.6 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.5 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/>
<path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.1 18.9 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.5 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
<path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.5 26.8 36 24 36c-5.3 0-9.8-3.4-11.3-8.1l-6.6 5.1C9.6 39.7 16.2 44 24 44z"/>
<path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.4 5.6-6.3 7.1l6.2 5.2C38.7 37.4 44 31.1 44 24c0-1.3-.1-2.7-.4-3.5z"/>
</svg>`;

async function initAuth() {

    const { data: { session } } = await supabaseClient.auth.getSession();

    currentUser = session ? session.user : null;

    renderAuthArea();
}

function renderAuthArea() {

    const area = document.getElementById("authArea");

    if (!area) return;

    if (!currentUser) {

        area.innerHTML = `
            <button class="google-btn" id="authBtn" type="button">
                ${googleIconSVG}
                Sign in with Google
            </button>
        `;

        document.getElementById("authBtn").onclick = signInWithGoogle;

        return;
    }

    const name =
        currentUser.user_metadata.full_name ||
        currentUser.email;

    const initial = name.trim().charAt(0).toUpperCase();

    const avatarUrl = currentUser.user_metadata.avatar_url;

    area.innerHTML = `
        <button class="user-chip" id="userChipBtn" type="button">
            ${avatarUrl
                ? `<img class="user-avatar-img" src="${avatarUrl}" alt="">`
                : `<span class="user-avatar">${initial}</span>`
            }
            <span class="user-name">${name}</span>
        </button>
        <div class="user-menu" id="userMenu">
            <button id="signOutBtn" type="button">Sign out</button>
        </div>
    `;

    document.getElementById("userChipBtn").onclick = (event) => {

        event.stopPropagation();

        document.getElementById("userMenu").classList.toggle("show");
    };

    document.getElementById("signOutBtn").onclick = signOutUser;
}

document.addEventListener("click", () => {

    const menu = document.getElementById("userMenu");

    if (menu) menu.classList.remove("show");
});

async function signInWithGoogle() {
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: "https://yaswanth0219.github.io/Campus-Bite/",
            queryParams: {
                prompt: "select_account"
            }
        }
    });

    if (error) {
        console.error("Google sign-in error:", error);
        alert("Couldn't sign in: " + error.message);
    }
}

async function signOutUser() {

    await supabaseClient.auth.signOut();

    currentUser = null;

    renderAuthArea();

    document.getElementById("orderTracker").style.display = "none";

    renderOrderHistory([]);
}

supabaseClient.auth.onAuthStateChange((_event, session) => {

    currentUser = session ? session.user : null;

    renderAuthArea();

    loadCurrentOrder();
});



// ===============================
// FOOD COURTS AND MENU DISPLAY
// ===============================


const foodCourts = [
    {
        id: 1,
        name: "Punjabi Tadka",
        image: "images/Punjabi Tadka Chef Logo.png"
    },
    {
        id: 2,
        name: "South Indian Hub",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEnRMjxFgpAtRvTDhjEQnaIPxNleV9AL57cVUvR_CP1g&s=10"
    },
    {
        id: 3,
        name: "Sharma Snacks",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Pizza Corner",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Chaap Express",
        image: "images/Chaap Express Grilled Delight Logo.png"
    }
];

let selectedVendor = null;


// DISPLAY FOOD COURTS

function renderFoodCourts() {

    document.body.classList.remove("searching");

    document.getElementById("searchResults").style.display = "none";

    selectedVendor = null;

    document.getElementById("menuHeading").textContent =
        "Choose Your Food Court";

    document.getElementById("selectedVendorName").textContent =
        "Five food courts";

    document.getElementById("vendorDescription").textContent =
        " · Choose where to order";

    document.getElementById("backToCourts").style.display = "none";

    document.getElementById("menuFilters").style.display = "none";

    document.querySelectorAll(".filter").forEach(button => {
        button.classList.toggle("active", button.dataset.cat === "all");
    });

    grid.innerHTML = foodCourts.map(court => `
        <article class="court-card"
            onclick="selectFoodCourt(${court.id})">

            <img src="${court.image}" alt="${court.name}">

            <h3>${court.name} →</h3>

        </article>
    `).join("");
}


// SELECT A FOOD COURT

function selectFoodCourt(id, updateHistory = true) {

    if (updateHistory) {
        history.pushState(
            { page: "foodCourt", vendorId: id },
            ""
        );
    }

    selectedVendor = id;

    const court = foodCourts.find(c => c.id === id);

    document.getElementById("menuHeading").textContent = court.name + " Menu";
    document.getElementById("selectedVendorName").textContent = court.name;
    document.getElementById("vendorDescription").textContent = " · Available food items";
    document.getElementById("backToCourts").style.display = "inline-block";
    document.getElementById("menuFilters").style.display = "flex";

    document.querySelectorAll(".filter").forEach(button => {
        button.classList.toggle("active", button.dataset.cat === "all");
    });

    renderMenuItems("all");
}


// DISPLAY ITEMS FROM SELECTED FOOD COURT

function renderFoodCard(item) {
    return `
        <article class="food-card">

            <div class="food-img"
                style="background-image: url('${item.img}')">
            </div>

            <div class="food-info">

                <h3>${item.name}</h3>

                <div class="vendor-name">
                    🏪 ${vendorNames[item.vendor_id]}
                </div>

                <p>${item.desc}</p>

                <div class="food-bottom">

                    <span class="price">₹${item.price}</span>

                    <button class="add"
                        onclick="addItem(${item.id})">
                        + Add
                    </button>

                </div>

            </div>

        </article>
    `;
}

function renderMenuItems(category = "all") {

    const filteredItems = menu.filter(item => {

        const correctVendor =
            Number(item.vendor_id) === selectedVendor;

        const correctCategory =
            category === "all" || item.cat === category;

        return correctVendor && correctCategory;
    });

    if (filteredItems.length === 0) {

        grid.innerHTML = `
            <p>No food items available yet.</p>
        `;

        return;
    }

    grid.innerHTML = filteredItems.map(renderFoodCard).join("");
}


// SEARCH FOOD ITEMS

function searchFood() {

    const searchInput = document.getElementById("foodSearch");
    const searchText = searchInput.value.trim().toLowerCase();

    const resultsSection = document.getElementById("searchResults");
    const resultsGrid = document.getElementById("searchResultsGrid");

    // If search is empty, restore normal page
    if (searchText === "") {
        resultsSection.style.display = "none";
        document.body.classList.remove("searching");
        renderFoodCourts();
        return;
    }

    // Search across all food courts
    const results = menu.filter(item => {

        const itemName = item.name.toLowerCase();
        const itemDescription = (item.desc || "").toLowerCase();
        const courtName = (vendorNames[item.vendor_id] || "").toLowerCase();

        return (
            itemName.includes(searchText) ||
            itemDescription.includes(searchText) ||
            courtName.includes(searchText)
        );
    });

    // Show results directly below search bar
    document.body.classList.add("searching");
    resultsSection.style.display = "block";

    document.getElementById("searchResultsHeading").textContent =
        `Search Results (${results.length})`;

    // No matching items
    if (results.length === 0) {
        resultsGrid.innerHTML =
            "<p>No matching food items found.</p>";
        return;
    }

    // Display matching food items
    resultsGrid.innerHTML = results.map(renderFoodCard).join("");
}


// CLEAR SEARCH
function clearFoodSearch() {
    document.getElementById("foodSearch").value = "";
    renderFoodCourts();
}


// BACK TO FOOD COURTS
document.getElementById("backToCourts").onclick = function () {
    history.back();
};

window.addEventListener("popstate", function (event) {

    if (event.state && event.state.page === "foodCourt") {
        selectFoodCourt(event.state.vendorId, false);
    } else {
        renderFoodCourts();
    }

});



// ===============================
// ADD ITEM
// ===============================

function addItem(id) {

    const item = menu.find(item => item.id === id);

    const found = cart.find(item => item.id === id);

    if (found) {
        found.qty++;
    } else {
        cart.push({
            ...item,
            qty: 1
        });
    }

    save();

    openCart();

    toast(item.name + " added to your order");
}


// ===============================
// SAVE CART
// ===============================

function save() {

    localStorage.setItem(
        "campusbite-cart",
        JSON.stringify(cart)
    );

    updateCart();
}


// ===============================
// UPDATE CART
// ===============================

function updateCart() {

    document.getElementById("cartCount").textContent =
        cart.reduce(
            (total, item) => total + item.qty,
            0
        );

    const el = document.getElementById("cartItems");

    if (cart.length === 0) {

        el.innerHTML = `
            <p style="
                color:#777;
                text-align:center;
                margin-top:60px
            ">
                Your cart is empty.<br>
                Add something delicious.
            </p>
        `;

    } else {

        el.innerHTML = cart
            .map(item => `
                <div class="cart-row">

                    <div>

                        <b>${item.name}</b>

                        <small>
                            ₹${item.price} × ${item.qty}
                        </small>

                    </div>

                    <div>

                        <b>
                            ₹${item.price * item.qty}
                        </b>

                        <br>

                        <button
                            class="remove"
                            onclick="removeItem(${item.id})">
                            Remove
                        </button>

                    </div>

                </div>
            `)
            .join("");
    }

    document.getElementById("cartTotal").textContent =
        "₹" +
        cart.reduce(
            (total, item) =>
                total + item.price * item.qty,
            0
        );
}


// ===============================
// REMOVE ITEM
// ===============================

function removeItem(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    save();
}


// ===============================
// OPEN / CLOSE CART
// ===============================

function openCart() {

    document
        .getElementById("cartPanel")
        .classList.add("open");

    document
        .getElementById("overlay")
        .classList.add("show");
}


function closeCart() {

    document
        .getElementById("cartPanel")
        .classList.remove("open");

    document
        .getElementById("overlay")
        .classList.remove("show");
}


// ===============================
// TOAST MESSAGE
// ===============================

function toast(message) {

    const t = document.getElementById("toast");

    t.textContent = message;

    t.classList.add("show");

    setTimeout(() => {
        t.classList.remove("show");
    }, 2200);
}


function showOrderConfirmation(code, total) {

    const modal = document.getElementById("confirmationModal");

    document.getElementById("confirmationCode").textContent = code;
    document.getElementById("confirmationTotal").textContent = "₹" + total;

    modal.classList.add("show");
}


// ===============================
// CATEGORY FILTERS
// ===============================

document.querySelectorAll(".filter").forEach(button => {

    button.onclick = () => {

        document.querySelectorAll(".filter").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        if (selectedVendor !== null) {
            renderMenuItems(button.dataset.cat);
        }

    };

});



// ===============================
// CART BUTTONS
// ===============================

document.getElementById("cartBtn").onclick =
    openCart;

document.getElementById("closeCart").onclick =
    closeCart;

document.getElementById("overlay").onclick =
    closeCart;


// ===============================
// PLACE PRE-ORDER
// ===============================

document.getElementById("checkout").onclick =
    async () => {

        // Make sure cart isn't empty
        if (cart.length === 0) {

            toast("Add an item first");

            return;
        }

        // Must be signed in to place an order
        if (!currentUser) {

            toast("Please sign in with Google first");

            signInWithGoogle();

            return;
        }


        // Generate order code
        const code =
            "CB-" +
            Math.floor(1000 + Math.random() * 9000);


        // Calculate total
        const total =
            cart.reduce(
                (sum, item) =>
                    sum + item.price * item.qty,
                0
            );


const vendorIds = [
    ...new Set(cart.map(item => item.vendor_id))
];

if (vendorIds.length !== 1) {
    toast("Please order from one vendor at a time");
    return;
}

const vendorId = vendorIds[0];

const order = {

    order_code: code,

    student_id: currentUser.id,

    student_name:
        currentUser.user_metadata.full_name ||
        currentUser.email,

    vendor_id: vendorId,

    items: cart.map(item => ({

        name: item.name,

        quantity: item.qty,

        price: item.price

    })),

    total_amount: total,

    status: "placed"
};


        // Send order to Supabase
        const { data, error } =
            await supabaseClient
                .from("orders")
                .insert([order])
                .select();


        // Check for errors
        if (error) {

            console.error("Order error:", error);
            alert(
                "Order failed!\n\n" +
                "Message: " + error.message + "\n" +
                "Details: " + error.details + "\n" +
                "Hint: " + error.hint
            );
            toast("Couldn't place order");
            return;
        }


            // Success
            // Refresh order tracker
            await loadCurrentOrder();

            // Empty cart
            cart = [];

            save();

            closeCart();

            // Show order confirmation
            setTimeout(() => {
                showOrderConfirmation(code, total);
            }, 100);
            
    };


// ===============================
// OPEN VENDOR DASHBOARD
// ===============================

document.getElementById("vendorDemo").onclick = () => {
    window.location.href = "vendor/";
};
// ===============================
// START WEBSITE
// ===============================
// ===============================
// STUDENT ORDER TRACKER
// ===============================


async function loadCurrentOrder() {

    const tracker = document.getElementById("orderTracker");

    if (!currentUser) {
        tracker.style.display = "none";
        renderOrderHistory([]);
        return;
    }

    const { data: orders, error } = await supabaseClient
        .from("orders")
        .select("*")
        .eq("student_id", currentUser.id)
        .order("created_at", { ascending: false })
        .limit(10);

    if (error) {
        console.error("Order fetching error:", error);
        toast("Could not load your order");
        return;
    }

    const activeStatuses = [
        "placed",
        "accepted",
        "preparing",
        "ready"
    ];

    const activeOrder = (orders || []).find(order =>
        activeStatuses.includes(
            String(order.status).trim().toLowerCase()
        )
    );

    if (activeOrder) {
        showOrderTracker(activeOrder);
    } else {
        tracker.style.display = "none";
    }

    await loadOrderHistory();
}
// ===============================
// ORDER HISTORY
// ===============================

async function loadOrderHistory() {

    if (!currentUser) {
        renderOrderHistory([]);
        return;
    }

    const { data, error } = await supabaseClient
        .from("orders")
        .select("*")
        .eq("student_id", currentUser.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Could not load order history:", error);
        return;
    }

    renderOrderHistory(data || []);
}
// ===============================
// CLEAR ORDER HISTORY
// ===============================

const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const clearConfirmBox = document.getElementById("clearHistoryConfirm");
const confirmClearHistory = document.getElementById("confirmClearHistory");
const cancelClearHistory = document.getElementById("cancelClearHistory");

// Open confirmation box
clearHistoryBtn?.addEventListener("click", () => {
    clearConfirmBox.classList.add("show");
});

// Cancel deletion
cancelClearHistory?.addEventListener("click", () => {
    clearConfirmBox.classList.remove("show");
});

// Confirm deletion
confirmClearHistory?.addEventListener("click", async () => {

    if (!currentUser) {
        toast("Please sign in first");
        return;
    }

    confirmClearHistory.disabled = true;
    confirmClearHistory.textContent = "Clearing...";

    try {

        const { data, error } = await supabaseClient
            .from("orders")
            .delete()
            .eq("student_id", currentUser.id)
            .in("status", ["collected", "rejected"])
            .select();

        if (error) throw error;

        clearConfirmBox.classList.remove("show");

        await loadOrderHistory();

        toast(
            data.length > 0
                ? "Order history cleared successfully!"
                : "No completed orders found."
        );

    } catch (error) {

        console.error("Delete error:", error);

        alert("Failed to clear history: " + error.message);

    } finally {

        confirmClearHistory.disabled = false;
        confirmClearHistory.textContent = "Yes, clear";

    }
});


function renderOrderHistory(orderList) {

const list =
    document.getElementById("historyList");

if (!list) return;


    // Only show completed/rejected orders
    const completedOrders =
        orderList.filter(order =>
            order.status === "collected" ||
            order.status === "rejected"
        );


if (completedOrders.length === 0) {

    list.innerHTML = `
        <div class="history-empty">
            No past orders yet.
        </div>
    `;

    return;
}
    list.innerHTML = completedOrders.map(order => {

        const status =
            order.status === "collected"
                ? "✓ Collected"
                : "✕ Rejected";


        return `

            <div class="history-item">

                <div>

                    <div class="history-code">
                        #${order.order_code}
                    </div>

                    <div class="history-info">
                        ${order.student_name}
                        · ₹${order.total_amount}
                    </div>

                </div>

                <div class="history-status">
                    ${status}
                </div>

            </div>

        `;

    }).join("");
}


function showOrderTracker(order) {

    const tracker =
        document.getElementById("orderTracker");

    if (!tracker) return;

    tracker.style.display = "block";

    document.getElementById("trackerCode")
        .textContent = "#" + order.order_code;

    const statusNames = {
        placed: "Order Placed",
        accepted: "Order Accepted",
        preparing: "Preparing Your Food",
        ready: "Ready for Pickup",
        collected: "Order Collected",
        rejected: "Order Rejected"
    };

    document.getElementById("trackerStatus")
        .textContent =
        statusNames[order.status] || order.status;


    const steps = [
        "placed",
        "accepted",
        "preparing",
        "ready",
        "collected"
    ];

    const currentIndex =
        steps.indexOf(order.status);


    steps.forEach((status, index) => {

        const element =
            document.getElementById(
                "step-" + status
            );

        if (!element) return;

        element.classList.toggle(
            "active",
            index <= currentIndex
        );

    });
}


// Live status updates

supabaseClient
    .channel("student-order-status")
    .on(
        "postgres_changes",
        {
            event: "UPDATE",
            schema: "public",
            table: "orders"
        },
        payload => {

            if (
    currentUser &&
    payload.new.student_id === currentUser.id
) {

    if (
        payload.new.status === "collected" ||
        payload.new.status === "rejected"
    ) {

        document.getElementById(
            "orderTracker"
        ).style.display = "none";

    } else {

        showOrderTracker(payload.new);

    }

    loadOrderHistory();
}


        }
    )
    .subscribe();

// ===============================
// ORDER HISTORY MODAL
// ===============================

const historyBtn =
    document.getElementById("historyBtn");

const historyOverlay =
    document.getElementById("historyOverlay");

const closeHistory =
    document.getElementById("closeHistory");


historyBtn.onclick = async () => {

    historyOverlay.classList.add("show");

    await loadOrderHistory();
};


closeHistory.onclick = () => {

    historyOverlay.classList.remove("show");

};



historyOverlay.onclick = (event) => {

    if (event.target === historyOverlay) {

        historyOverlay.classList.remove("show");

    }

};

// TRACK ORDER BUTTON


const trackOrderBtn = document.getElementById("trackOrderBtn");
const trackOrderOverlay = document.getElementById("trackOrderOverlay");
const closeTrackOrder = document.getElementById("closeTrackOrder");

trackOrderBtn.addEventListener("click", async () => {

    trackOrderOverlay.classList.add("show");

    document.getElementById("orderTracker").style.display = "none";
    document.getElementById("noActiveOrder").style.display = "none";

    await loadCurrentOrder();

    const activeTracker = document.getElementById("orderTracker");

    if (activeTracker.style.display === "none") {
        document.getElementById("noActiveOrder").style.display = "block";
    }

});

closeTrackOrder.addEventListener("click", () => {
    trackOrderOverlay.classList.remove("show");
});


// Load current order when page opens

history.replaceState({ page: "courts" }, "");

initAuth().then(loadCurrentOrder);

renderFoodCourts();
updateCart();
