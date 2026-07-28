// =========================================
// ITECH - script.js
// =========================================

// Initialize AOS
document.addEventListener("DOMContentLoaded", function () {

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true
        });
    }

});

// =========================================
// Navbar Shadow
// =========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("shadow");

    } else {

        navbar.classList.remove("shadow");

    }

});

// =========================================
// Hero Typing Effect
// =========================================

const heroTitle = document.querySelector(".hero h1");

if (heroTitle) {

    const text = "Premium Apple Accessories";

    heroTitle.innerHTML = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            heroTitle.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, 70);

        }

    }

    typing();

}

// =========================================
// Product Search
// =========================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        document.querySelectorAll(".product-item").forEach(product => {

            const title = product.querySelector("h5").textContent.toLowerCase();

            if (title.includes(value)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

}

// =========================================
// Product Filter
// =========================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const filter = this.dataset.filter;

        document.querySelectorAll(".product-item").forEach(product => {

            if (filter === "all" || product.classList.contains(filter)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

});

// =========================================
// Product Card Hover
// =========================================

document.querySelectorAll(".product-card").forEach(card => {

    card.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", function () {

        this.style.transform = "translateY(0)";

    });

});

// =========================================
// Smooth Scrolling
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// =========================================
// Back To Top Button
// =========================================

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
bottom:25px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#0d6efd;
color:#fff;
font-size:20px;
cursor:pointer;
display:none;
z-index:9999;
transition:.3s;
`;

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// =========================================
// Footer Year
// =========================================

const year = document.getElementById("year");

if (year) {

    year.innerHTML = new Date().getFullYear();

}

// =========================================
// Console
// =========================================

console.log("ITECH Website Loaded Successfully");
// ======================================
// ITECH Premium JavaScript
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // AOS
    // ===============================

    if (typeof AOS !== "undefined") {

        AOS.init({
            duration: 1000,
            once: true
        });

    }

    // ===============================
    // Loading Screen
    // ===============================

    window.addEventListener("load", () => {

        const loader = document.getElementById("loader");

        if (loader) {

            setTimeout(() => {

                loader.style.opacity = "0";
                loader.style.visibility = "hidden";

            }, 1200);

        }

    });

    // ===============================
    // Navbar Shadow
    // ===============================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.classList.add("shadow");

        } else {

            navbar.classList.remove("shadow");

        }

    });

    // ===============================
    // Scroll Progress
    // ===============================

    const progress = document.getElementById("progressBar");

    window.addEventListener("scroll", () => {

        if (!progress) return;

        const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const scrolled =
            (window.scrollY / height) * 100;

        progress.style.width = scrolled + "%";

    });

    // ===============================
    // Cursor Glow
    // ===============================

    const cursor = document.querySelector(".cursor-glow");

    document.addEventListener("mousemove", e => {

        if (!cursor) return;

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    });

    // ===============================
    // Product Search
    // ===============================

    const search = document.getElementById("searchInput");

    if (search) {

        search.addEventListener("keyup", function () {

            const value = this.value.toLowerCase();

            document.querySelectorAll(".product-item").forEach(product => {

                const title = product.querySelector("h5").textContent.toLowerCase();

                if (title.includes(value)) {

                    product.style.display = "";

                } else {

                    product.style.display = "none";

                }

            });

        });

    }

    // ===============================
    // Product Filter
    // ===============================

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.addEventListener("click", function () {

            document.querySelectorAll(".filter-btn").forEach(btn => {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            const filter = this.dataset.filter;

            document.querySelectorAll(".product-item").forEach(product => {

                if (
                    filter === "all" ||
                    product.classList.contains(filter)
                ) {

                    product.style.display = "";

                } else {

                    product.style.display = "none";

                }

            });

        });

    });

    // ===============================
    // Wishlist
    // ===============================

    document.querySelectorAll(".wishlist-btn").forEach(button => {

        button.addEventListener("click", function () {

            this.classList.toggle("active");

            const icon = this.querySelector("i");

            if (icon.classList.contains("far")) {

                icon.classList.remove("far");

                icon.classList.add("fas");

            } else {

                icon.classList.remove("fas");

                icon.classList.add("far");

            }

        });

    });

    // ===============================
    // Theme Toggle
    // ===============================

    const toggle = document.getElementById("themeToggle");

    if (localStorage.getItem("theme") === "light") {

        document.body.classList.add("light-mode");

        if (toggle) {

            toggle.innerHTML =
                '<i class="fas fa-sun"></i>';

        }

    }

    if (toggle) {

        toggle.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            if (document.body.classList.contains("light-mode")) {

                localStorage.setItem("theme", "light");

                toggle.innerHTML =
                    '<i class="fas fa-sun"></i>';

            } else {

                localStorage.setItem("theme", "dark");

                toggle.innerHTML =
                    '<i class="fas fa-moon"></i>';

            }

        });

    }

    // ===============================
    // Smooth Scroll
    // ===============================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    // ===============================
    // Back To Top
    // ===============================

    const topBtn = document.createElement("button");

    topBtn.innerHTML =
        '<i class="fas fa-arrow-up"></i>';

    topBtn.id = "topBtn";

    document.body.appendChild(topBtn);

    topBtn.style.cssText = `
position:fixed;
bottom:25px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#0d6efd;
color:#fff;
font-size:18px;
display:none;
cursor:pointer;
z-index:9999;
transition:.3s;
`;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    console.log("ITECH Loaded Successfully");

});