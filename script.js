
function toggleTechcare(event) {
    if (event) {
        event.preventDefault();
    }

    const details = document.getElementById("techcare-details");

    if (details.style.display === "block") {
        details.style.display = "none";
    } else {
        details.style.display = "block";
        details.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}
function togglePhishing(event) {
    if (event) {
        event.preventDefault();
    }

    const details = document.getElementById("phishing-details");

    details.classList.toggle("show");

    if (details.classList.contains("show")) {
        details.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}