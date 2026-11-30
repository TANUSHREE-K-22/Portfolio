
// =====================================
// 1. DARK / LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
    );
});


// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");

    const isOpen = mainNav.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});


// =====================================
// 3. NAVIGATION CARD HIGHLIGHT
// =====================================

const navLinks = document.querySelectorAll("#mainNav a");

navLinks.forEach(link => {

    const targetId = link.getAttribute("href");
    const targetBlock = document.querySelector(targetId);

    if (!targetBlock) return;

    // Hover highlight
    link.addEventListener("mouseenter", () => {
        targetBlock.classList.add("nav-hover");
    });

    link.addEventListener("mouseleave", () => {
        targetBlock.classList.remove("nav-hover");
    });

    // Keyboard highlight
    link.addEventListener("focus", () => {
        targetBlock.classList.add("nav-hover");
    });

    link.addEventListener("blur", () => {
        targetBlock.classList.remove("nav-hover");
    });

    // Click highlight
    link.addEventListener("click", () => {

        document.querySelectorAll(".nav-selected")
            .forEach(card => {
                card.classList.remove("nav-selected");
            });

        targetBlock.classList.add("nav-selected");

        // Close mobile navigation
        mainNav.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

        // Open education popup
        if (targetId === "#education") {
            openEducation();
        }
    });
});


// =====================================
// 4. EDUCATION POPUP
// =====================================

// Create popup using the existing education card

const educationCard = document.getElementById("education");

let educationModal = document.getElementById("educationModal");

if (educationCard && !educationModal) {

    educationModal = document.createElement("div");
    educationModal.id = "educationModal";
    educationModal.className = "education-modal";
    educationModal.hidden = true;

    educationModal.innerHTML = `
        <div class="education-popup">
            <button class="education-close"
                    id="educationClose"
                    type="button"
                    aria-label="Close education">
                ✕
            </button>

            <h2>🎓 Education Journey</h2>

            ${educationCard.querySelector(".timeline").outerHTML}
        </div>
    `;

    document.body.appendChild(educationModal);
}

function openEducation() {
    if (!educationModal) return;

    educationModal.hidden = false;
}

function closeEducation() {
    if (!educationModal) return;

    educationModal.hidden = true;
}

if (educationModal) {

    educationModal.addEventListener("click", event => {
        if (event.target === educationModal) {
            closeEducation();
        }
    });

    document.addEventListener("click", event => {
        if (event.target.id === "educationClose") {
            closeEducation();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeEducation();
        }
    });
}



/* PROJECT POPUPS */


function openProjectPopup(popupId, event) {
    if (event) event.preventDefault();

    document.querySelectorAll(".project-modal").forEach(popup => {
        popup.hidden = true;
    });

    const popup = document.getElementById(popupId);

    if (!popup) return;

    popup.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeProjectPopup(popupId) {
    const popup = document.getElementById(popupId);

    if (popup) {
        popup.hidden = true;
    }

    const education = document.getElementById("education");

    const educationOpen = education && !education.hidden;

    const anotherProjectOpen = [...document.querySelectorAll(".project-modal")]
        .some(item => !item.hidden);

    if (!educationOpen && !anotherProjectOpen) {
        document.body.style.overflow = "";
    }
}

function toggleTechcare(event) {
    openProjectPopup("techcare-modal", event);
}

function togglePhishing(event) {
    openProjectPopup("phishing-modal", event);
}
// XOR BACKPROPAGATION PROJECT

function toggleXOR(event) {
    openProjectPopup("xor-modal", event);
}


function closeProjectPopup(popupId) {
    const popup = document.getElementById(popupId);

    if (popup) {
        popup.hidden = true;
    }

    // Restore normal page scrolling
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";

    // Also remove any scroll lock from inline styles
    document.body.style.position = "";
    document.body.style.height = "";
}


// =====================================
// 7. FIND ON PAGE
// =====================================

const findToggle = document.getElementById("findToggle");
const findPanel = document.getElementById("findPanel");
const findClose = document.getElementById("findClose");

const pageSearch = document.getElementById("pageSearch");
const searchStatus = document.getElementById("searchStatus");
const searchResults = document.getElementById("searchResults");

findToggle.addEventListener("click", () => {

    findPanel.hidden = !findPanel.hidden;

    if (!findPanel.hidden) {
        pageSearch.focus();
    }
});

findClose.addEventListener("click", () => {

    findPanel.hidden = true;

    pageSearch.value = "";
    searchStatus.textContent = "";
    searchResults.innerHTML = "";

    removeSearchHighlights();
});

function removeSearchHighlights() {

    document.querySelectorAll(".search-highlight")
        .forEach(section => {
            section.classList.remove("search-highlight");
        });
}

pageSearch.addEventListener("input", () => {

    removeSearchHighlights();

    searchResults.innerHTML = "";

    const query = pageSearch.value.trim().toLowerCase();

    if (!query) {
        searchStatus.textContent = "";
        return;
    }

    const sections = document.querySelectorAll(
        "main section, main .card"
    );

    let matches = [];

    sections.forEach(section => {

        const text = (
            section.innerText + " " +
            (section.dataset.search || "")
        ).toLowerCase();

        if (text.includes(query)) {
            matches.push(section);
        }
    });

    if (matches.length === 0) {
        searchStatus.textContent = "No matching results found.";
        return;
    }

    searchStatus.textContent =
        matches.length + " matching result(s) found.";

    matches.forEach(section => {

        const heading = section.querySelector("h1, h2, h3");

        const resultButton = document.createElement("button");

        resultButton.className = "search-result";
        resultButton.type = "button";
        resultButton.textContent =
            heading ? heading.innerText : "Matching section";

        resultButton.addEventListener("click", () => {

            removeSearchHighlights();

            section.classList.add("search-highlight");

            section.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });

        searchResults.appendChild(resultButton);
    });
});


// =====================================
// 8. ACTIVE NAVIGATION LINK
// =====================================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});
