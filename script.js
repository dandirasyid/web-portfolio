//Hamburger
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const toggleWrapper = document.querySelector(".toggle-wrapper");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");

    // kalau belum ada toggle di dalam nav, pindahkan
    if (window.innerWidth <= 768) {
        if (!navLinks.contains(toggleWrapper)) {
            navLinks.appendChild(toggleWrapper);
        }
    }
});

// jika resize ke desktop, kembalikan toggle ke posisi kanan
window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        document.querySelector(".navbar").appendChild(toggleWrapper);
    }
});

// Dark / Light Mode
const modeSwitch = document.getElementById("modeSwitch");
const body = document.body;

// Default aktif (dark mode)
body.classList.add("dark");
modeSwitch.checked = true;

modeSwitch.addEventListener("change", () => {
    if (modeSwitch.checked) {
        body.classList.add("dark");
    } else {
        body.classList.remove("dark");
    }
});

// Load More Portfolio
const loadMoreBtn = document.getElementById("loadMore");
const hiddenItems = document.querySelectorAll(".portfolio-card.hidden");
let visibleCount = 3;

loadMoreBtn.addEventListener("click", () => {
    for (let i = 0; i < 3 && visibleCount < hiddenItems.length + 3; i++) {
        if (hiddenItems[visibleCount - 3]) {
            hiddenItems[visibleCount - 3].classList.remove("hidden");
        }
        visibleCount++;
    }
    if (visibleCount >= hiddenItems.length + 3) {
        loadMoreBtn.style.display = "none";
    }
});

// Portfolio
document.addEventListener("DOMContentLoaded", () => {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const portfolioGrid = document.querySelector(".portfolio-grid");
    const portfolioItems = Array.from(
        document.querySelectorAll(".portfolio-item")
    );
    const loadMoreBtn = document.getElementById("loadMore");
    const ITEMS_PER_LOAD = 2; // Jumlah item yang muncul setiap klik Load More
    let currentFilter = "all";
    let visibleCount = 0;

    // Fungsi untuk menampilkan item sesuai filter & jumlah visibleCount
    function updatePortfolio() {
        // Filter items
        let filteredItems = portfolioItems.filter((item) => {
            return (
                currentFilter === "all" ||
                item.classList.contains(currentFilter)
            );
        });

        // Shuffle filtered items
        filteredItems.sort(() => Math.random() - 0.5);

        // Kosongkan grid
        portfolioGrid.innerHTML = "";

        // Tampilkan item sesuai visibleCount
        const fragment = document.createDocumentFragment();
        filteredItems.forEach((item, index) => {
            if (index < visibleCount) {
                item.style.display = "block";
                fragment.appendChild(item);
            }
        });
        portfolioGrid.appendChild(fragment);

        // Atur visibilitas tombol Load More
        if (visibleCount >= filteredItems.length) {
            loadMoreBtn.style.display = "none";
        } else {
            loadMoreBtn.style.display = "inline-block";
        }
    }

    // Event filter button
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            currentFilter = btn.dataset.filter;
            visibleCount = ITEMS_PER_LOAD; // Reset jumlah visible saat ganti filter
            updatePortfolio();
        });
    });

    // Event Load More
    loadMoreBtn.addEventListener("click", () => {
        visibleCount += ITEMS_PER_LOAD;
        updatePortfolio();
    });

    // Inisialisasi pertama
    visibleCount = ITEMS_PER_LOAD;
    updatePortfolio();
});
