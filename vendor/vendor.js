
// ===============================
// VENDOR STATE
// ===============================

let allOrders = [];
let currentFilter = "all";

let currentVendorId = null;
let currentVendorName = null;
let currentUser = null;


// ===============================
// HELPERS
// ===============================

const $ = (id) => document.getElementById(id);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function formatTime(dateString) {
    if (!dateString) return "";

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleString([], {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
    });
}


// ===============================
// AUTHENTICATION
// ===============================

const googleIconSVG = `
<svg class="google-icon" viewBox="0 0 48 48" width="18" height="18">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.6 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.5 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/>
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.1 18.9 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.5 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.5 26.8 36 24 36c-5.3 0-9.8-3.4-11.3-8.1l-6.6 5.1C9.6 39.7 16.2 44 24 44z"/>
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.4 5.6-6.3 7.1l6.2 5.2C38.7 37.4 44 31.1 44 24c0-1.3-.1-2.7-.4-3.5z"/>
</svg>`;

function initVendorAuth() {
    supabaseClient.auth.onAuthStateChange((_event, session) => {
        currentUser = session?.user ?? null;

        currentVendorId = null;
        currentVendorName = null;

        renderAuthArea();

        // Run Supabase queries outside the auth callback.
        setTimeout(() => resolveVendor(), 0);
    });
}

function renderAuthArea() {
    const area = $("authArea");
    if (!area) return;

    if (!currentUser) {
        area.innerHTML = `
            <button class="google-btn" id="authBtn" type="button">
                ${googleIconSVG}
                Sign in with Google
            </button>
        `;

        $("authBtn").onclick = signInWithGoogle;
        return;
    }

    const metadata = currentUser.user_metadata || {};
    const name = metadata.full_name || currentUser.email || "Vendor";
    const avatarUrl = metadata.avatar_url;
    const initial = name.trim().charAt(0).toUpperCase();

    area.innerHTML = `
        <button class="user-chip" id="userChipBtn" type="button">
            ${
                avatarUrl
                    ? `<img class="user-avatar-img" src="${escapeHTML(avatarUrl)}" alt="">`
                    : `<span class="user-avatar">${escapeHTML(initial)}</span>`
            }
            <span class="user-name">${escapeHTML(name)}</span>
        </button>

        <div class="user-menu" id="userMenu">
            <button id="signOutBtn" type="button">Sign out</button>
        </div>
    `;

    $("userChipBtn").onclick = (event) => {
        event.stopPropagation();
        $("userMenu")?.classList.toggle("show");
    };

    $("signOutBtn").onclick = async () => {
        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            console.error("Sign out error:", error);
            alert("Couldn't sign out: " + error.message);
        }
    };
}

document.addEventListener("click", () => {
    $("userMenu")?.classList.remove("show");
});

async function signInWithGoogle() {
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: "https://yaswanth0219.github.io/Campus-Bite/vendor/",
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


// ===============================
// IDENTIFY VENDOR
// ===============================

async function resolveVendor() {
    const gate = $("vendorGate");
    const dashboard = $("dashboardMain");
    const vendorName = $("vendorName");

    if (!currentUser) {
        vendorName.textContent = "Sign in required";
        gate.textContent = "Please sign in with Google to view your dashboard.";
        gate.style.display = "block";
        dashboard.style.display = "none";
        allOrders = [];
        return;
    }

    gate.textContent = "Checking vendor account...";
    gate.style.display = "block";
    dashboard.style.display = "none";

    const { data, error } = await supabaseClient
        .from("vendor_accounts")
        .select("vendor_id, vendor_name")
        .eq("user_id", currentUser.id)
        .maybeSingle();

    if (error || !data) {
        console.error("Vendor lookup error:", error);

        vendorName.textContent = "Not a registered vendor";
        gate.textContent =
            "This Google account isn't registered as a vendor yet. Ask your admin to add it.";

        return;
    }

    currentVendorId = data.vendor_id;
    currentVendorName = data.vendor_name;

    document.title = `${currentVendorName} | CampusBite Vendor Dashboard`;
    vendorName.textContent = currentVendorName;

    gate.style.display = "none";
    dashboard.style.display = "block";

    await loadOrders();
}


// ===============================
// LOAD ORDERS
// ===============================

async function loadOrders() {
    if (!currentVendorId) return;

    const { data, error } = await supabaseClient
        .from("orders")
        .select("*")
        .eq("vendor_id", currentVendorId)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Load orders error:", error);

        $("ordersList").innerHTML = `
            <div class="empty-orders">
                Couldn't load orders.<br>
                ${escapeHTML(error.message)}
            </div>
        `;
        return;
    }

    allOrders = data || [];

    updateStats();
    renderOrders();
}


// ===============================
// DASHBOARD STATS
// ===============================

function updateStats() {
    $("totalOrders").textContent = allOrders.length;

    $("newOrders").textContent =
        allOrders.filter(order => order.status === "placed").length;

    $("preparingOrders").textContent =
        allOrders.filter(order => order.status === "preparing").length;

    $("readyOrders").textContent =
        allOrders.filter(order => order.status === "ready").length;
}


// ===============================
// RENDER ORDERS
// ===============================

function renderOrders() {
    const container = $("ordersList");

    const orders = currentFilter === "all"
        ? allOrders
        : allOrders.filter(order => order.status === currentFilter);

    if (!orders.length) {
        const filterName = currentFilter === "placed"
            ? "new"
            : currentFilter;

        container.innerHTML = `
            <div class="empty-orders">
                No ${filterName === "all" ? "" : escapeHTML(filterName + " ")}orders found.
            </div>
        `;
        return;
    }

    container.innerHTML = orders.map(order => {
        let items = [];

        try {
            items = Array.isArray(order.items)
                ? order.items
                : JSON.parse(order.items || "[]");
        } catch {
            items = [];
        }

        const itemsHTML = items.map(item => `
            <div class="order-item">
                <span class="item-name">
                    ${escapeHTML(item.name)} × ${Number(item.quantity) || 0}
                </span>
                <span class="item-qty">
                    ₹${(Number(item.price) || 0) * (Number(item.quantity) || 0)}
                </span>
            </div>
        `).join("");

        const status = String(order.status || "").toLowerCase();
        const statusClass = `status-${status}`;

        return `
            <article class="order-card">
                <div class="order-top">
                    <div>
                        <div class="order-code">
                            #${escapeHTML(order.order_code)}
                        </div>
                        <div class="order-time">
                            ${formatTime(order.created_at)}
                        </div>
                    </div>

                    <span class="status-badge ${statusClass}">
                        ${escapeHTML(status)}
                    </span>
                </div>

                <div class="order-student">
                    <strong>Student:</strong>
                    ${escapeHTML(order.student_name || "Student")}
                </div>

                <div class="order-items">
                    ${itemsHTML}
                </div>

                <div class="order-bottom">
                    <div class="order-total">
                        ₹${Number(order.total_amount) || 0}
                    </div>

                    <div class="order-actions">
                        ${getActionButton(order)}
                    </div>
                </div>
            </article>
        `;
    }).join("");
}


// ===============================
// ORDER ACTION BUTTONS
// ===============================

function getActionButton(order) {
    const buttons = {
        placed: `
            <button class="accept-btn"
                onclick="updateOrder('${order.id}', 'accepted')">
                ✓ Accept Order
            </button>
        `,

        accepted: `
            <button class="prepare-btn"
                onclick="updateOrder('${order.id}', 'preparing')">
                👨‍🍳 Start Preparing
            </button>
        `,

        preparing: `
            <button class="ready-btn"
                onclick="updateOrder('${order.id}', 'ready')">
                📦 Mark Ready
            </button>
        `,

        ready: `
            <button class="collect-btn"
                onclick="updateOrder('${order.id}', 'collected')">
                ✓ Mark Collected
            </button>
        `
    };

    return buttons[order.status] || `
        <button disabled>✓ Completed</button>
    `;
}


// ===============================
// UPDATE ORDER STATUS
// ===============================

async function updateOrder(id, newStatus) {
    if (!currentVendorId) return;

    const { error } = await supabaseClient
        .from("orders")
        .update({ status: newStatus })
        .eq("id", id)
        .eq("vendor_id", currentVendorId);

    if (error) {
        console.error("Update order error:", error);
        alert("Couldn't update order:\n\n" + error.message);
        return;
    }

    await loadOrders();
}


// ===============================
// ORDER FILTERS
// ===============================

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        currentFilter = button.dataset.filter;

        renderOrders();
    });
});


// ===============================
// CLEAR ORDER HISTORY
// ===============================

function setupVendorClearHistory() {
    const clearBtn = $("clearVendorHistory");
    const confirmPanel = $("vendorClearConfirm");
    const cancelBtn = $("cancelVendorClear");
    const confirmBtn = $("confirmVendorClear");

    if (!clearBtn || !confirmPanel || !cancelBtn || !confirmBtn) {
        console.error("Clear History elements not found!");
        return;
    }

    clearBtn.addEventListener("click", () => {
        confirmPanel.classList.toggle("show");
    });

    cancelBtn.addEventListener("click", () => {
        confirmPanel.classList.remove("show");
    });

    confirmBtn.addEventListener("click", async () => {
        if (!currentUser || !currentVendorId) {
            alert("Please sign in again.");
            return;
        }

        confirmBtn.disabled = true;
        confirmBtn.textContent = "Clearing...";

        try {
            const { data, error } = await supabaseClient
                .from("orders")
                .delete()
                .eq("vendor_id", currentVendorId)
                .in("status", ["collected", "rejected"])
                .select();

            if (error) throw error;

            console.log("Deleted vendor orders:", data);

            confirmPanel.classList.remove("show");
            await loadOrders();

        } catch (error) {
            console.error("Clear History failed:", error);
            alert("Could not clear history: " + error.message);

        } finally {
            confirmBtn.disabled = false;
            confirmBtn.textContent = "Clear History";
        }
    });
}


// ===============================
// START DASHBOARD
// ===============================

setupVendorClearHistory();
initVendorAuth();


// Refresh orders every 5 seconds.
setInterval(() => {
    if (currentVendorId) loadOrders();
}, 5000);
