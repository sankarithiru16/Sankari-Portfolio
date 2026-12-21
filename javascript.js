const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll(".sidebar nav a");

function updateActiveLink() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 200) {
            current = section.getAttribute("id");
        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });
}
window.addEventListener("scroll", updateActiveLink);
links.forEach(link => {

    link.addEventListener("click", function () {

        links.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});
