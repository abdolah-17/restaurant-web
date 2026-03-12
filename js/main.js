document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");

    setupMobileMenu();
    setupHeaderState();
    setupRevealAnimation();
    setupCounters();
    setupMenuFiltering();
    setupOrderExperience();
    setCurrentYear();
});

function setupMobileMenu() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-menu]");

    if (!toggle || !menu) {
        return;
    }

    const closeMenu = () => {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
        const isOpen = document.body.classList.toggle("menu-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) {
            closeMenu();
        }
    });
}

function setupHeaderState() {
    const header = document.querySelector(".site-header");

    if (!header) {
        return;
    }

    const updateHeader = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}

function setupRevealAnimation() {
    const items = document.querySelectorAll("[data-reveal]");

    if (!items.length) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.16 }
    );

    items.forEach((item) => observer.observe(item));
}

function setupCounters() {
    const counters = document.querySelectorAll("[data-counter]");

    if (!counters.length) {
        return;
    }

    const animateCounter = (element) => {
        const target = Number(element.dataset.counter || 0);
        const suffix = element.dataset.suffix || "";
        const duration = 1000;
        const startTime = performance.now();

        const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const value = Math.round(target * easeOutCubic(progress));
            element.textContent = `${value}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        };

        requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));
}

function setupMenuFiltering() {
    const cards = Array.from(document.querySelectorAll("[data-menu-grid] .dish-card"));
    const filterButtons = Array.from(document.querySelectorAll("[data-filter-btn]"));
    const context = document.querySelector("#menu-context");
    const emptyState = document.querySelector("[data-menu-empty]");
    const searchInput = document.querySelector("[data-menu-search-input]");

    if (!cards.length || !filterButtons.length) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const categoryParam = normalizeText(params.get("category") || "");
    const searchParam = normalizeText(params.get("search") || "");
    let currentFilter = filterButtons.some((button) => button.dataset.filter === categoryParam) ? categoryParam : "all";

    if (searchInput && searchParam) {
        searchInput.value = params.get("search") || "";
    }

    const setActiveButton = (filter) => {
        filterButtons.forEach((button) => {
            button.classList.toggle("is-active", button.dataset.filter === filter);
        });
    };

    const updateContext = () => {
        if (!context) {
            return;
        }

        const activeLabel = currentFilter === "all"
            ? "all dishes"
            : filterButtons.find((button) => button.dataset.filter === currentFilter)?.textContent || currentFilter;

        if (searchParam && currentFilter !== "all") {
            context.textContent = `Showing ${activeLabel.toLowerCase()} that match "${params.get("search")}".`;
            return;
        }

        if (searchParam) {
            context.textContent = `Search results for "${params.get("search")}" across the full menu.`;
            return;
        }

        if (currentFilter !== "all") {
            context.textContent = `Focused on ${activeLabel.toLowerCase()} so the menu feels easier to browse.`;
            return;
        }

        context.textContent = "Use the category chips below or search from the homepage to focus the menu instantly.";
    };

    const applyFilters = () => {
        let visibleCount = 0;

        cards.forEach((card) => {
            const category = normalizeText(card.dataset.category || "");
            const name = normalizeText(card.dataset.name || "");
            const text = normalizeText(card.textContent || "");
            const categoryMatch = currentFilter === "all" || category === currentFilter;
            const searchMatch = !searchParam || `${name} ${category} ${text}`.includes(searchParam);
            const visible = categoryMatch && searchMatch;
            card.classList.toggle("is-hidden", !visible);

            if (visible) {
                visibleCount += 1;
            }
        });

        if (emptyState) {
            emptyState.hidden = visibleCount !== 0;
        }

        updateContext();
    };

    setActiveButton(currentFilter);
    applyFilters();

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            currentFilter = button.dataset.filter || "all";
            setActiveButton(currentFilter);
            applyFilters();

            const url = new URL(window.location.href);

            if (currentFilter === "all") {
                url.searchParams.delete("category");
            } else {
                url.searchParams.set("category", currentFilter);
            }

            window.history.replaceState({}, "", url);
        });
    });
}

function setupOrderExperience() {
    const form = document.querySelector("[data-order-form]");

    if (!form) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const itemName = params.get("item") || "Charred Truffle Pizza";
    const itemPrice = Number(params.get("price") || 18);
    const itemImage = params.get("image") || "images/menu-pizza.jpg";

    const itemNode = document.querySelector("[data-order-item]");
    const descriptionNode = document.querySelector("[data-order-description]");
    const priceNode = document.querySelector("[data-order-price]");
    const imageNode = document.querySelector("[data-order-image]");
    const qtyInput = document.querySelector("[data-order-qty]");
    const totalNodes = document.querySelectorAll("[data-order-total]");
    const addonNode = document.querySelector("[data-order-addon]");
    const etaNode = document.querySelector("[data-order-eta]");
    const summaryLineNode = document.querySelector("[data-order-summary-line]");
    const feedbackNode = document.querySelector("[data-order-feedback]");
    const addonInputs = Array.from(document.querySelectorAll("input[name='add-on']"));
    const speedInputs = Array.from(document.querySelectorAll("input[name='delivery-speed']"));

    const descriptions = {
        "Charred Truffle Pizza": "Roasted mushrooms, basil oil, whipped ricotta, and peppered crust.",
        "Citrus Burrata Pizza": "Tomato base, burrata finish, arugula, and a subtle chili honey edge.",
        "Midnight Smash Burger": "Double sear patties, smoked cheddar, ember sauce, and crisp onions.",
        "Maple Pepper Burger": "Caramelized onions, black pepper glaze, lettuce crunch, and soft brioche.",
        "Chili Butter Momo": "Soft folds glazed in chili butter with toasted sesame and citrus herbs.",
        "Saffron Chicken Momo": "Fragrant filling, silky wrap, and a cooling yogurt-mint finish."
    };

    if (itemNode) {
        itemNode.textContent = itemName;
    }

    if (descriptionNode) {
        descriptionNode.textContent = descriptions[itemName] || "Selected from the Noor Ember signature menu.";
    }

    if (priceNode) {
        priceNode.textContent = formatCurrency(itemPrice);
    }

    if (imageNode) {
        imageNode.src = itemImage;
        imageNode.alt = itemName;
    }

    const getSelectedAddon = () => addonInputs.find((input) => input.checked);
    const getSelectedSpeed = () => speedInputs.find((input) => input.checked);

    const updateOrder = () => {
        const qty = Math.max(1, Number(qtyInput?.value || 1));
        const selectedAddon = getSelectedAddon();
        const selectedSpeed = getSelectedSpeed();
        const addonPrice = Number(selectedAddon?.dataset.addonPrice || 0);
        const total = itemPrice * qty + addonPrice;

        totalNodes.forEach((node) => {
            node.textContent = formatCurrency(total);
        });

        if (addonNode) {
            addonNode.textContent = selectedAddon?.value || "Keep it classic";
        }

        if (etaNode) {
            etaNode.textContent = selectedSpeed?.dataset.eta || "12-18 minutes";
        }

        if (summaryLineNode) {
            summaryLineNode.textContent = `${qty} x ${itemName}`;
        }
    };

    qtyInput?.addEventListener("input", updateOrder);
    addonInputs.forEach((input) => input.addEventListener("change", updateOrder));
    speedInputs.forEach((input) => input.addEventListener("change", updateOrder));
    updateOrder();

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const name = form.elements["full-name"]?.value || "Guest";
        const eta = getSelectedSpeed()?.dataset.eta || "12-18 minutes";

        if (feedbackNode) {
            feedbackNode.hidden = false;
            feedbackNode.textContent = `Thanks, ${name}. Your ${itemName} order is queued. Estimated arrival: ${eta}.`;
        }
    });
}

function setCurrentYear() {
    document.querySelectorAll("[data-current-year]").forEach((node) => {
        node.textContent = String(new Date().getFullYear());
    });
}

function normalizeText(value) {
    return value.toLowerCase().trim();
}

function formatCurrency(value) {
    return `$${value.toFixed(2)}`;
}

function easeOutCubic(value) {
    return 1 - Math.pow(1 - value, 3);
}
