// Add your real contact details here before publishing.
const CONTACT = {
    email: "aditinalawade06@gmail.com",
    linkedin: "https://www.linkedin.com/in/aditi-nalawade-a383843a5/",
    github: "https://github.com/aditinalawade27"
};

// Contact links
const emailLink = document.getElementById("emailLink");
const linkedinLink = document.getElementById("linkedinLink");
const githubLink = document.getElementById("githubLink");

if (emailLink) {
    emailLink.href = `mailto:${CONTACT.email}`;
}

if (linkedinLink) {
    linkedinLink.href = CONTACT.linkedin;
}

if (githubLink) {
    githubLink.href = CONTACT.github;
}


// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });

}