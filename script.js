const navbar = document.getElementById("navbar");
const links = document.querySelectorAll(".nav-link");
const toggleBtn = document.getElementById("darkToggle");

/* Navbar scroll effect */
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

/* Active menu highlight */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const offset = section.offsetTop - 150;
        const height = section.offsetHeight;

        if (window.scrollY >= offset && window.scrollY < offset + height) {
            current = section.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

/* Form validation */
document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    if (name.value.trim() === "") {
        nameError.textContent = "Name is required";
        valid = false;
    }

    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        valid = false;
    } else if (!pattern.test(email.value)) {
        emailError.textContent = "Invalid email format";
        valid = false;
    }

    if (message.value.trim() === "") {
        messageError.textContent = "Message cannot be empty";
        valid = false;
    }

    if (valid) alert("Form submitted successfully!");
});

/* Dark mode with LocalStorage */
if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
}

toggleBtn.onclick = () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
    } else {
        localStorage.setItem("darkMode", "disabled");
    }
};