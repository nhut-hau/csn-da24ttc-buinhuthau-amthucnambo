document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".section-heading, .intro-text, .featured .row"
    );

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });

});