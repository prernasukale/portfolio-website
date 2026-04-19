function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function toggleProject(card) {
    card.classList.toggle("active");
}

function copyEmail() {
    navigator.clipboard.writeText("preranasukale@gmail.com");
    alert("Email copied!");
}
function showHireMessage() {
    let msg = document.getElementById("hireMsg");
    msg.style.display = "block";
}

// Smooth scroll
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
        .scrollIntoView({ behavior: 'smooth' });
    });
});