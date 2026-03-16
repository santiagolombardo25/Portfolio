const projects = document.querySelectorAll(".project");

projects.forEach(project => {
project.addEventListener("mouseenter", () => {
project.style.transform = "translateY(-8px) scale(1.02)";
});

project.addEventListener("mouseleave", () => {
project.style.transform = "translateY(0) scale(1)";
});
});